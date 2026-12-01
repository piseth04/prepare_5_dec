# Reap Local

Reap Local helps visitors and local hosts plan a day around Siem Reap. A list of activities alone can hide the time spent traveling and eating. The planner shows when each stop starts, when the group will finish, and what the group should budget.

## Core journey

Choose interests, available hours, group size and budget. Generate a trip, or add individual experiences from the catalog. Adjust the schedule, reorder destinations, then copy or print the itinerary. Named trips and the active draft stay in browser storage.

## Planning rules

- The generator ranks feasible combinations by interest coverage, then stop count, then lower group cost. Ties retain catalog order. Its time limit includes activities, transfers and meals.
- Starting time defaults to 09:00. Each transfer between consecutive stops initially takes 30 minutes. Arrival at the first destination and the return journey are outside the timeline. The shared transport expense is one allowance for the whole group.
- The default itinerary includes one 30-minute meal after the first activity. Travelers can request zero to three meals. Extra meals are spread across later stops, with at most one meal per stop. Only scheduled meals incur the per-person, per-meal allowance.
- The editor, generator, clipboard and print view use the same timing and expense rules. Overnight entries indicate the day offset. Previous saves acquire the schedule defaults and retain their order and cost allowances.
- All monetary inputs use USD. The currency selector changes displayed estimates throughout the app. KHR starts at an illustrative 4,000 per USD. Travelers can edit that rate, and KHR summaries include the rate used. Language, currency and rate persist independently of trip data.
- The interface, destination descriptions and shared summaries support English and Khmer. The app serves its photos and licensed fonts locally.

## Catalog and evidence

The 12 experiences span nature, arts and culture, markets and food, adventure, community tourism and hands-on workshops. Costs and durations are sample planning values. Operating hours, availability, travel times and community outcomes require local confirmation.

The expanded catalog uses destination and operator descriptions for context.

- Prek Toal floating village and bird sanctuary. [Tourism Cambodia](https://www.tourismcambodia.org/cbet_site/destinations/prek_toal)
- Village walks in Banteay Srei. [Visit Siem Reap](https://visitsiemreap.com.kh/transport/)
- Hands-on pottery in Siem Reap. [Khmer Ceramics & Fine Arts Centre](https://www.khmerceramics.com/homepage/classes-and-activities/siem-reap-classes-and-activities/pottery-classes-and-art-in-siem-reap/)
- Khmer cooking classes in the city. [Park Hyatt Siem Reap](https://www.hyatt.com/content/dam/hotel/propertysites/assets/park/repph/documents/en_us/dining/Dining-Experiences.pdf)
- Silk production and weaving in Puok. [Artisans Angkor](https://artisansangkor.com/visit-us/angkor-silk-farm/)
- Kayaking near Me Chrey. [Visit Siem Reap](https://visitsiemreap.com.kh/nature/)

## Acceptance and scope

P0 requires a feasible timed itinerary that can be copied or saved as a PDF from the browser. P1 adds persistent bilingual display, currency conversion, catalog coverage and an accessible responsive workflow. The implementation uses React, Vite and local browser APIs. Live routing, bookings and exchange-rate feeds are outside this MVP.
