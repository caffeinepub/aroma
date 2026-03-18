# AROMA - Language Selection Popup

## Current State
AROM is a devotional products e-commerce app with hero section, product pages, search, profile screen, and cart screen. No language selection exists.

## Requested Changes (Diff)

### Add
- Language selection popup/modal that appears on first visit (before any site content is accessible)
- List of 11 languages: Hindi, Bengali, Odia, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Malayalam, English
- Highlighted/selected state for chosen language with checkmark or accent color
- Confirm/Enter button that dismisses popup and enters the site
- localStorage persistence so popup doesn't re-appear on return visits
- A way to change language later (hamburger menu or settings option)

### Modify
- App.tsx or main layout to show language gate before rendering main site

### Remove
- Nothing

## Implementation Plan
1. Create LanguageSelectionPopup component: full-screen overlay with centered card, scrollable list of language options, each with native script name + English name, highlighted selected option
2. Store selected language in localStorage key `aroma_language`
3. On app load, check localStorage; if no language saved, show popup
4. Add "Change Language" option accessible from the hamburger/menu area
5. Use AROMA brand colors (saffron #D9774C, gold #D8A790, white) for popup styling
6. Mobile-first, smooth fade-in animation
