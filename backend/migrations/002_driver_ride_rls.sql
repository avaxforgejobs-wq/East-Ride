-- East Ride — Driver RLS policies for accepting searching rides & sending counter-offers
-- Run this in your Supabase SQL editor after 001_initial_schema.sql

-- Allow drivers to accept an unassigned 'searching' ride
create policy "Drivers can accept searching rides"
  on public.rides for update
  using (
    status = 'searching'
    and driver_id is null
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'driver'
    )
  )
  with check (
    auth.uid() = driver_id
    and status = 'accepted'
  );

-- Allow drivers to view fare offers on 'searching' rides
create policy "Drivers can view offers on searching rides"
  on public.fare_offers for select
  using (
    exists (
      select 1 from public.rides r
      join public.profiles p on p.id = auth.uid()
      where r.id = ride_id
        and r.status = 'searching'
        and p.role = 'driver'
    )
  );

-- Allow drivers to insert counter-offers on 'searching' rides
create policy "Drivers can counter-offer on searching rides"
  on public.fare_offers for insert
  with check (
    from_role = 'driver'
    and exists (
      select 1 from public.rides r
      join public.profiles p on p.id = auth.uid()
      where r.id = ride_id
        and r.status = 'searching'
        and p.role = 'driver'
    )
  );
