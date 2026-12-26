# Northline Estates
A fictional architecture and real-estate portfolio demonstration. Open `index.html` from a static HTTP host. No build tools, dependencies, API keys, forms backend, authentication, payment, tracker or network services are required. Favorites are stored locally in the browser (nothing personal); comparisons exist in memory only. Inquiry selectors demonstrate validation and never transmit or retain any inquiry data. The demo does not represent a real agency or available homes.

## Image provenance
All images are independently sourced, illustrative references rather than depictions of the fictional homes or verified property interiors. Photographs and architectural references were downloaded from the public, free-photo pages below, whose pages expressly state the Unsplash License. Their locally optimized WebP files do not use external hotlinks. Original photos are by their respective credited creators; the Northline name, interface and listing data are fictional. See [Unsplash License](https://unsplash.com/license) and their [commercial use guidance](https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-personal-or-commercial-projects). No endorsement or association is implied. If converting this demo into a genuine property listing business, replace these reference photos with verified property media and check necessary rights/releases.

| Asset | Creator | Source page | Image CDN ID |
|---|---|---|---|
| hero.webp | Michael Brown | [Modern luxury home with swimming pools at dusk](https://unsplash.com/photos/modern-luxury-home-with-swimming-pools-at-dusk-q6eSeT3euLU) | 1757356657991-c3fd6e2e812e |
| villa.webp | Alef Morais | [Modern house with wood and stone exterior](https://unsplash.com/photos/modern-house-with-wood-and-stone-exterior-hPu2n_SfV7Q) | 1760067537293-6b30141d6a52 |
| stone.webp | walter | [Modern luxury house with contemporary architecture and stone accents](https://unsplash.com/photos/modern-luxury-house-with-contemporary-architecture-and-stone-accents-EZI7eC-od_U) | 1769780265587-037ee842c0b0 |
| wood.webp | Alef Morais | [Modern house with wooden facade and stone accents](https://unsplash.com/photos/modern-house-with-wooden-facade-and-stone-accents-emnfe1YR6io) | 1766603636562-531bb3e1dda8 |
| night.webp | sidath vimukthi | [Lit-up modern house with pool at night](https://unsplash.com/photos/lit-up-modern-house-with-pool-at-night-e6c0viHJfBc) | 1743439895141-20db90962997 |
| living.webp | Marina Nazina (designer Alisa Katunina) | [Modern living room with glass partition and marble floor](https://unsplash.com/photos/modern-living-room-with-glass-partition-and-marble-floor-i-bV22bZrQk) | 1765766600807-1aa22f3dee72 |
| dining.webp | Aalo Lens | [Modern dining room with large windows and mountain view](https://unsplash.com/photos/modern-dining-room-with-large-windows-and-mountain-view-qis-hFSFILQ) | 1758957530781-4ff54e09bee2 |
| apartment.webp | Spl Interiors | [Modern apartment building with balconies](https://unsplash.com/photos/modern-apartment-building-with-balconies-E_fB9DIjLu4) | 1747909020005-6dc48e78a4dd |
| townhouse.webp | Andreas Kruszakin-Liboska | [Modern houses illuminated at dusk with clear sky](https://unsplash.com/photos/modern-houses-illuminated-at-dusk-with-clear-sky-47115nK33Qc) | 1767948693674-e96ae5a755c9 |
| lounge.webp | Aalo Lens | [Modern living room with sectional sofa and artwork](https://unsplash.com/photos/modern-living-room-with-sectional-sofa-and-artwork-ugIfsN9l_q4) | 1758957701419-2c6e266f7988 |

All sources reviewed 26 December 2026. The CDN URLs follow `https://images.unsplash.com/photo-<ID>`; images were resized and converted to WebP, not altered to represent a real residence.

## Typography
Locally packaged Cormorant Garamond and Jost are distributed under the SIL Open Font License; their respective unchanged OFL notices are included in assets. WOFF files are format-converted from the locally installed open fonts. The Northline mark is original vector branding.

## Functional test checklist
- Quick search combines city, residence type, and budget; main filters include search by name/location/features, category, price, saved-only view and sorting.
- Favorites are safely stored locally with validated IDs; browser storage denial falls back to in-memory use.
- Compare two or three homes, clear selections; a fourth cannot be added.
- Detail dialogs have keyboard focus, Escape closure, gallery buttons and left/right navigation.
- Inquiry selects a residence, day, time, format and demo acknowledgement; the confirmation is a preview only.
- Responsive layouts, reduced-motion styles, proper labels, local assets, no raw HTML injection or runtime third-party connections. Browser-specific verification is pending independent live QA.
