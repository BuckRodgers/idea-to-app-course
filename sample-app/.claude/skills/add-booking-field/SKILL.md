---
name: add-booking-field
description: Add a new field to SlotSnap bookings (for example phone number or session type) consistently across domain types, validation, form, all three data adapters, SQL migration, Firestore rules and tests. Use whenever a booking field is added, renamed or removed.
---

# Add a booking field

A booking field lives in SEVEN places. Missing one causes bugs that only show up on one data route.

## Checklist (do these in order)
1. **Domain**: add the field to `Booking` in `src/domain/booking.ts`. Add any limits to `LIMITS`.
2. **Test first**: add cases to `src/domain/validation.test.ts` for valid and invalid values. Run `npm test` and watch them FAIL.
3. **Validation**: add the rule to `validateBooking` in `src/domain/validation.ts`. Tests should now pass.
4. **Form**: add the input to `src/components/BookingForm.tsx` with a `<label htmlFor>`, `autoComplete` if relevant, `aria-invalid`, `aria-describedby` and a `<FieldError>`. Add it to `EMPTY_FORM`.
5. **Adapters**:
   - Local: usually nothing; check `create()` cleans the value (trim/lowercase).
   - Supabase: add it to `BookingRow` and `toBooking()` (snake_case column name).
   - Firebase: nothing in code, but see rules below.
6. **Database security**:
   - New SQL migration file `supabase/migrations/00N_<name>.sql` with `alter table ... add column` and a `check` constraint that matches the validation. NEVER edit an old migration that has already run.
   - `firestore.rules`: add the key to `hasOnly([...])` in `isValidBooking` and validate its type and size.
7. **Owner view**: show it in `src/components/BookingsPanel.tsx` if the owner needs it.

## Done when
- `npm test && npm run lint && npm run build` all pass.
- The form shows a clear error message for a bad value.
- The new field is NOT logged anywhere if it is personal data.
