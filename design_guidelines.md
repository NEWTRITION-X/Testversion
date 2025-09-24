# FoodStandards Hub Design Guidelines

## Design Approach
**Design System Approach** - Using a professional enterprise design system (Material Design or Fluent Design) given the utility-focused, information-dense nature of this compliance management application. The interface prioritizes efficiency, data clarity, and regulatory compliance over visual flair.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 220 85% 25% (deep professional blue)
- Dark Mode: 220 60% 85% (light blue for contrast)

**Secondary/Status Colors:**
- Success: 142 76% 36% (compliance green)
- Warning: 38 92% 50% (review pending orange)
- Error: 0 84% 60% (non-compliance red)
- Info: 217 91% 60% (neutral information blue)

**Background & Surface:**
- Light Mode: 0 0% 98% (off-white)
- Dark Mode: 222 84% 5% (dark charcoal)

### B. Typography
**Primary Font:** Inter (Google Fonts)
- Headers: 600-700 weight
- Body: 400-500 weight
- Data/Code: JetBrains Mono for document numbers and IDs

**Hierarchy:**
- Page Titles: text-2xl font-semibold
- Section Headers: text-lg font-medium
- Body Text: text-sm font-normal
- Data Labels: text-xs font-medium uppercase tracking-wide

### C. Layout System
**Tailwind Spacing Units:** 2, 4, 6, 8, 12, 16
- Consistent use of p-4, m-6, gap-8 for primary spacing
- Dense data tables use p-2, py-1 for compact information display
- Page margins: px-6 lg:px-12

### D. Component Library

**Navigation:**
- Sidebar navigation with collapsible sections
- Breadcrumb navigation for deep hierarchical data
- Tab navigation for related content areas

**Data Display:**
- Clean tables with alternating row colors
- Status badges with consistent color coding
- Progress bars for compliance percentages
- Card layouts for dashboard KPIs

**Forms:**
- Multi-step forms for document uploads
- Inline editing for quick updates
- File upload zones with drag-and-drop
- Approval workflow indicators

**Overlays:**
- Modal dialogs for document details
- Slide-over panels for quick actions
- Confirmation dialogs for critical actions

### E. Specific Design Patterns

**Dashboard Layout:**
- Grid-based KPI cards (3-4 columns on desktop)
- Priority-based color coding for compliance status
- Sortable data tables with fixed headers
- Quick action buttons prominently placed

**Compliance Matrix:**
- Tree structure navigation on left (standards hierarchy)
- Detail panel on right showing requirements and evidence
- Visual indicators for completion status
- Expandable rows for requirement details

**Document Management:**
- List view with metadata columns
- Version history timeline
- Approval status workflow visualization
- Preview panes for supported file types

**Search & Filters:**
- Persistent filter sidebar
- Search suggestions and autocomplete
- Saved search configurations
- Clear filter states and reset options

## Key Principles
1. **Information Density:** Maximize useful data per screen while maintaining readability
2. **Status Clarity:** Clear visual indicators for compliance, approval, and deadline states
3. **Workflow Support:** Design flows that match regulatory processes
4. **Accessibility:** WCAG 2.1 AA compliance with consistent dark mode support
5. **Professional Tone:** Clean, trustworthy design appropriate for regulatory environments

## Images
No hero images or decorative graphics. Focus on:
- Icon library: Heroicons for consistency
- Status indicators and badges
- Document type icons
- Simple charts and progress visualizations
- Company logos in minimal header treatment

The design should feel authoritative and efficient, supporting complex compliance workflows without visual distractions.