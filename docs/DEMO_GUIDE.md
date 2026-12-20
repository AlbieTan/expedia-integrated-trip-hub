# Expedia — Your trip, connected

Interactive student concept for ET5132. Expedia-inspired visual design; not an official Expedia product.

## Open the demo

While the local preview is running: http://127.0.0.1:4173/

For an offline presentation, open `demo/Expedia-Demo.html` in a modern desktop browser. All app assets are embedded; no installation, account or network is needed. Reload to reset the in-memory demo. The screen is shown in a selectable iPhone or Pixel preview.

The live HTTP app was verified in the browser. The standalone file passed a JavaScript syntax check, but automated file-URL opening was blocked by the preview browser's protocol policy; direct-file behaviour was not browser-verified.

To restart development: run `npm run dev -- --host 127.0.0.1 --port 4173 --strictPort` from this folder. Rebuild with `npm run build`, then run `node scripts/build-offline.mjs` to update the standalone file.

## Suggested presentation walkthrough

1. Home → Plan my whole trip.
2. Choose destination, origin, demo dates, travellers and budget. Preferences come after the first useful plan.
3. Build the Tokyo plan and arrive at Trip home. Overview, Itinerary, Bookings and Costs belong to the same trip. Global navigation is Explore / My trips / Account.
4. Open the itinerary, switch day/whole-trip map scope, edit a stop, or choose a suggested ticket. Timing overlaps block conflicting activity selections. Add interests and pace afterwards.
5. Try a different hotel or flight: inspect the price difference and resulting total, then save or close without applying. Undo restores the last selection. Optional services start unselected.
6. Continue to checkout, review the demo terms and pay with the fictional card.
7. View individual demo confirmations and return to the same Trip home. Review the document self-checklist, then preview a travel day to open a ticket or arrival plan.
8. Simulate a 90-minute flight delay. Compare original/proposed arrival timing and cost, approve the change and see it reflected in the itinerary. Help retains trip context.

For the worked example with two adults, the initial flight + hotel selection is S$2,120, plus S$280 estimated spending = S$2,400 expected total. Explicitly select Shibuya Sky (S$80), teamLab (S$180), airport transfer (S$120) and luggage storage (S$20) to produce S$2,520 at checkout and S$2,800 expected total. Estimates are not charged. Additional screens include category search, My trips, One Key/account, sharing preview and simulated support.

## Hotel-refusal service recovery walkthrough

After making the fictional booking, open **Help with this trip** (the chat icon), or the **Hotel refuses a confirmed booking** scenario in Trip overview.

1. Select **Hotel refused my booking**, or describe denied check-in in the message box. The app flags the urgent report using deterministic demo rules. A hypothetical question stays informational; **Talk to a person** is always available.
2. Select **Connect to demo agent**. Maya receives the booking and conversation context.
3. Select **Simulate verified supplier failure**. This establishes hotel overbooking, four unused nights and participation in the proposed prepaid-hotel pilot. These are simulated checks.
4. Choose a resolution: **Accept replacement stay** confirms Tokyo Central Stay for the same party/dates at S$0 additional cost. The original hotel payment is applied once, without also issuing a refund. Booking references and itinerary update.
5. Alternatively, select **Decline this stay & request a refund**, then **Simulate 12h without a resolution**. The rule initiates an eligible hotel refund to the fictional original card. Bank posting stays pending; a new stay is not booked. Accommodation help remains available.
6. Optionally **Accept goodwill credit**. US$75 demo OneKeyCash appears once in Account, separately from the existing SGD balance, refund and trip prices. The proposed agent discretion limit is US$150 per case.
7. Close and reopen support to resume the same case. Overview, Bookings and Costs retain the case outcome and original payment history. Reload the app to reset and demonstrate the other path.

The US$150 cap and 12-hour rule are proposed pilot assumptions, not current Expedia promises. Supplier recovery depends on participating partner agreements and is not guaranteed. No refund, compensation, reservation, agent contact or supplier check occurs outside this local simulation. OneKeyCash availability is assumed for the pilot; no currency conversion or live rewards integration is implemented.

Domain checks: `node --experimental-strip-types --test tests/recovery-model.test.mjs` verifies routing, eligibility gates, mutually exclusive replacement/refund outcomes and one-time goodwill/refund handling.

## Scope

- Tokyo, five days, Singapore departure, 1–6 adults, sample date choices.
- Local deterministic demo data; no live AI, routing, supplier inventory, payment, insurance or visa service.
- Booking/payment, sharing and support are simulated. No real reservations or messages are sent. No real card or identity information is collected.
- Prices are illustrative SGD. Custom stops and routing require real validation before production use.
- Document checkboxes record the traveller's self-review; they do not verify entry eligibility. Tickets and references are fictional and cannot be used for entry.
- Confirmed paid reservations cannot be silently edited; the demo routes unsupported changes to support. The flight-delay scenario demonstrates a supported approval flow.
- Data is held only in memory and resets on reload. Source files are included for further development.

## Sources and assets

Expedia public brand asset: https://www.expedia.com/_dms/header/logo.svg?locale=en_US&siteid=1 . Tokyo photo and illustrative map generated for this demo using the built-in image-generation tool. Icons: Radix Icons. Mobile device/keyboard infrastructure: bundled Product Design mobile-app starter. Runtime files remain intact.

The generated cartographic illustration is not a navigation product.

## Coordinated trip walkthrough

From Trip overview choose Coordinate my day to inspect a sample later Shibuya Sky visit. Review ticket, transport, dinner and estimated cost effects; approve to update Day 2 and add S$20 local spending once. Suggested tickets stay unbooked. For a confirmed selected ticket, the simulated supplier-confirmation checkbox is required. Prepare for departure includes the existing document checklist and an optional specialist quote request (illustrative S$60 per trip, government fees separate). Requests stay unpaid and excluded from totals. No application processing or approval is simulated.
