# Expedia Integrated Trip Hub

A student consulting case study and interactive prototype exploring how Expedia could make it easier to coordinate a trip and recover when plans go wrong. The concept brings itinerary changes, spending decisions and support into one connected experience.

[Explore the demo](https://et5132-expedia-trip-demo.vercel.app) · [View the full presentation](docs/ET5132-Expedia-Case-Study.pdf) · [Read the demo walkthrough](docs/DEMO_GUIDE.md)

Developed over two days for NTU's ET5132 module, with most of the time focused on the consulting analysis and proposal. The interactive prototype helped communicate the proposed experience. This is an independent academic project, not commissioned, endorsed or operated by Expedia Group.

**Status:** Completed academic consulting project for NTU's ET5132 module.

## My contribution

I led the problem framing, product concept and proposed solution design, turning the group's research into user journeys and an interactive prototype developed with AI assistance. I also designed how the solution was presented and contributed to the wider business analysis and financial evaluation.

This was a group assignment. The presentation and financial projections are group deliverables; this section describes my primary contribution to the shared work.

## Product decisions and learnings

**Keeping the consulting proposal central.** Our main focus was understanding the business problem, developing a recommendation and evaluating its commercial and financial implications. Within the two-day project, the prototype served as a supporting demonstration of the proposal.

**Showing how the concept could work.** The demo illustrates connected itinerary changes, separate spending states and a simulated service-recovery journey. These examples make the proposed trip coordination and support experience easier to explain alongside the group's presentation.

**Making the proposal easier to communicate.** My takeaway was the value of using an interactive example to explain a business idea. The prototype gave us a concrete way to show the proposed experience within a short consulting project; it was not developed through an extended design or user-testing process.

## Prototype snapshots

<table>
  <tr>
    <th>Connected trip overview</th>
    <th>Review timing changes</th>
    <th>Review costs and approve</th>
  </tr>
  <tr>
    <td><img src="docs/images/trip-overview.png" width="240" alt="Demo trip overview with coordination, preparation and support options"></td>
    <td><img src="docs/images/timing-review.png" width="240" alt="Preview of connected activity, transport and dinner timing changes"></td>
    <td><img src="docs/images/cost-approval.png" width="240" alt="Estimated spending differences and approval controls"></td>
  </tr>
</table>

## The business problem

Travellers often coordinate bookings, activities and transport separately, and disruptions can leave them navigating support across providers. Our case explores whether a more connected experience could give travellers a stronger reason to book and return to Expedia.

## The proposed experience

- **One trip workspace:** Keep itinerary, bookings and costs together, with optional connected services.
- **Review connected changes:** Show how moving an activity affects transport, meal timing and estimated spending before the traveller approves.
- **Clear spending status:** Distinguish paid bookings, estimated expenses and pending optional service requests.
- **Coordinated recovery:** Demonstrate urgent issue routing, a simulated human case owner and visible resolution progress after a hotel refuses a confirmed booking.

Existing Expedia planning features overlap with this concept. The proposed emphasis is on dependencies between trip components and ownership of the consequences when something changes.

## Try the demo

1. Choose **Plan my whole trip** and build the sample Tokyo itinerary.
2. Open **Coordinate my day** to preview a later Shibuya Sky visit and its connected effects.
3. Review the spending differences and approve the simulated changes.
4. Complete the fictional checkout, then try the hotel-refusal support scenario.
5. Compare the replacement-stay and eligible-refund recovery paths. Reload to reset the demo.

<details>
<summary>Recovery policy assumptions used in the demo</summary>

The proposed recovery policy uses a US$150 agent goodwill limit and a 12-hour decision deadline for an eligible, verified prepaid-hotel claim. Goodwill is separate from a refund. These are proposed pilot assumptions, not Expedia policies or service promises.

</details>

## Commercial and financial reasoning

The business case explores whether better trip coordination and service recovery could encourage additional bookings and repeat use. The group evaluated a proposed convenience fee alongside implementation and ongoing service costs, with cash-flow and investment-return projections in the [full presentation](docs/ET5132-Expedia-Case-Study.pdf).

These are illustrative scenarios, not validated demand or realised results. A pilot would need to test adoption, willingness to pay and the cost of delivering support.

<details>
<summary>Financial assumptions and scope</summary>

All financial outputs are illustrative scenario estimates. They are not realised returns, Expedia guidance, or evidence of validated customer demand. The assumptions include 25% adoption among the modelled US Expedia customer population by 2031 and a proposed 5% fee capped at US$30. The presented scenario assumes the fee reaches that cap on each Hub trip. Fee acceptance, adoption and support costs would need validation through a pilot.

The demo's Tokyo itinerary illustrates the interaction design. The financial scenario models a proposed US rollout; the demo is not a working US travel service.

See the [evidence notes](docs/EVIDENCE_NOTES.md) for metric definitions and limitations in the supplied presentation.

</details>

## Scope and limitations

- Sample Tokyo, Japan itinerary with selected dates and options.
- Deterministic demo rules; no live AI model, supplier inventory or routing service.
- Simulated reservations, payments, support agents, credits and refunds.
- Illustrative SGD trip prices, with USD goodwill shown separately.
- Document self-checks and optional assistance requests do not verify travel eligibility or process visa applications.
- No live restaurant, storage, rewards or government-service integration.
- No user research or production experiment establishes the proposed commercial outcomes.

## Implementation and credits

The prototype uses React, TypeScript and Vite, with a mobile-device preview based on the bundled Product Design starter. See [package.json](package.json) for dependencies and [the demo guide](docs/DEMO_GUIDE.md) for the full walkthrough.

AI tools assisted with implementation, visual assets and presentation preparation. Product framing, feature selection and project decisions were directed and reviewed as part of the student work. Expedia branding remains the property of its respective owner. Other research and image sources are credited in the presentation and existing demo documentation.

The full 47-slide group presentation is included as supplied, with teammate names replaced by placeholders. It includes the business analysis, problem identification, proposed solution, implementation plan, financial projections and references. Read the [evidence notes](docs/EVIDENCE_NOTES.md) for metric-scope clarifications and limitations in the original deck. Proposed partner integrations and commercial terms are concepts, not executed agreements.

## Run locally

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/`. No API keys, accounts or environment variables are required.

```sh
npm run check:runtime
node --experimental-strip-types --test tests/recovery-model.test.mjs
npm run build
npm run test:sites
```

The static frontend builds to `dist/client`. The build also prepares the starter's optional Sites worker output. For Vercel, use `npm run build` as the build command and `dist/client` as the output directory.

## Repository contents

- `src/` and `public/`: application, mobile preview and assets.
- `docs/ET5132-Expedia-Case-Study.pdf`: full group presentation.
- `docs/images/`: portfolio screenshots.
- `docs/DEMO_GUIDE.md`: detailed interaction walkthrough.
- `docs/EVIDENCE_NOTES.md`: scope clarifications for the supplied research and projections.
- `tests/`: recovery model and hosting checks.
- [Third-party notices](THIRD_PARTY_NOTICES.md): authorship, AI assistance and asset credits.
