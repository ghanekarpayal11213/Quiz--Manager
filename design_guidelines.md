# Real-Time Quiz Application - Design Guidelines

## Design Approach

**Reference-Based Approach** inspired by modern quiz platforms (Kahoot, Mentimeter) combined with productivity dashboard aesthetics (Linear, Notion) for the admin interface. This dual approach serves two distinct user experiences:
- **Admin Interface**: Data-rich dashboard with real-time monitoring capabilities
- **User Interface**: Clean, focused quiz-taking experience with gamified elements

**Core Principle**: Clear visual hierarchy that separates control (admin) from participation (user), with real-time feedback as the central design element.

---

## Typography

**Font Families** (via Google Fonts):
- **Primary**: Inter (400, 500, 600, 700) - UI elements, body text, dashboard data
- **Display**: Plus Jakarta Sans (600, 700, 800) - Quiz questions, headings, admin titles

**Type Scale**:
- Quiz Questions (User): text-4xl to text-5xl (bold) - maximum readability
- Admin Dashboard Headers: text-2xl to text-3xl (semibold)
- Question Options: text-xl (medium)
- Body/Labels: text-base (regular)
- Metadata/Stats: text-sm (medium)
- Captions: text-xs (regular)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: gap-6, gap-8, space-y-8
- Card margins: m-4, m-6
- Button padding: px-6 py-3, px-8 py-4

**Grid Structure**:
- Admin Dashboard: Sidebar (w-64) + Main Content Area (flex-1)
- User Quiz View: Single-column centered (max-w-4xl)
- Results Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Component Library

### Admin Dashboard Components

**Sidebar Navigation**:
- Fixed width (w-64) with admin branding at top
- Icon + label navigation items (py-3 px-4)
- Active state with distinct border-l-4 indicator
- Sections: Dashboard, Create Quiz, Active Sessions, Quiz Library, Analytics

**Quiz Builder Interface**:
- Form-based layout with clear sections
- Question cards with drag-to-reorder handles
- Add/remove question buttons with icon indicators
- Question type selector (multiple choice, true/false)
- Rich text editor for question content
- Option input fields with letter badges (A, B, C, D)
- Correct answer checkbox indicators

**Live Session Control Panel**:
- Large "Start Quiz" / "Next Question" / "End Quiz" action buttons (w-full, py-4)
- Current question display with countdown timer
- Participant count badge (animated pulse for new joins)
- Question progress indicator (e.g., "Question 3 of 10")

**Real-Time Results Dashboard**:
- Live participant grid showing avatars/names with response status
- Bar chart visualization for answer distribution (animated bars)
- Response time metrics
- Leaderboard component with ranking badges
- Individual answer tracking table with sortable columns

### User Interface Components

**Quiz Lobby**:
- Large join code input (text-3xl, letter-spacing wide)
- "Enter Quiz" button (w-full max-w-md, py-4)
- Waiting status with participant count
- Avatar/name input for identification

**Question Display**:
- Full-screen question card (min-h-screen with py-12 for vertical centering)
- Question text prominently displayed (text-4xl, font-bold, mb-8)
- Answer options as large, tappable cards (grid-cols-1 md:grid-cols-2, gap-4)
- Each option card: p-6, rounded-xl, border-2, with letter badge (A/B/C/D)
- Selected state: border-4 with scale transform
- Timer progress bar at top (h-2, animated width)

**Answer Feedback Screen**:
- Full-screen result display
- Checkmark or X icon (large, 96x96)
- Correct answer highlight
- Personal score update
- "Waiting for next question..." status

**Final Results**:
- Score summary card (text-center, p-8)
- Personal ranking display
- Top 3 podium visualization
- Option to see detailed breakdown

---

## Navigation Patterns

**Admin**:
- Persistent sidebar with hierarchical navigation
- Breadcrumb trail for deep sections
- Quick actions in top bar (Create New Quiz, View Active Sessions)

**User**:
- Linear flow: Join → Wait → Question → Answer → Feedback → Next (no back navigation)
- Exit quiz button in top-right corner
- Progress indicator showing question number

---

## Data Display Components

**Live Stats Cards**:
- Metric cards (p-6, rounded-lg) showing: Total Participants, Average Score, Questions Answered
- Large number display (text-4xl) with label (text-sm)
- Trend indicators (up/down arrows with percentage)

**Answer Distribution Chart**:
- Horizontal bar chart with percentage labels
- Each bar represents an answer option
- Animated growth on data update
- Color-coded for correct/incorrect

**Participant List**:
- Scrollable list with individual cards (py-3 px-4)
- Avatar + Name + Status indicator (waiting/answered/disconnected)
- Real-time answer updates with smooth transitions

**Leaderboard**:
- Ranked list with position numbers
- Score display with point badges
- Top 3 with special styling (larger cards, trophy icons)

---

## Real-Time Feedback Indicators

**Connection Status**:
- Persistent indicator in corner (green dot = connected, red = disconnected)
- Toast notifications for connection events

**Live Updates**:
- Subtle pulse animation on new participant join
- Smooth count-up animations for statistics
- Progress bars with animated transitions
- Ripple effect on answer submissions

**State Changes**:
- Loading spinners for transitions
- Skeleton screens while waiting for data
- Success/error toast notifications (top-right, slide-in animation)

---

## Forms

**Quiz Creation Form**:
- Multi-step wizard layout (Step 1: Details, Step 2: Questions, Step 3: Settings)
- Text inputs with floating labels (px-4 py-3, rounded-lg, border-2)
- Textarea for questions (min-h-32)
- Toggle switches for settings (show correct answers, time limits)
- Action buttons: Primary (Create Quiz), Secondary (Save Draft), Ghost (Cancel)

**Join Form**:
- Centered card (max-w-md, p-8)
- Large input for quiz code (text-2xl, text-center, tracking-widest)
- Auto-focus on mount
- Name input (text-xl, mb-4)

---

## Animations & Transitions

**Use Sparingly** - Only for meaningful feedback:
- Question transitions: Fade-out old, fade-in new (duration-300)
- Answer selection: Scale (scale-105) + border pulse
- Live data updates: Smooth number count-ups (duration-500)
- Participant joins: Slide-in from bottom (duration-300)
- No decorative animations

---

## Images

**Admin Dashboard**:
- No hero image needed (data-focused interface)
- Quiz thumbnail placeholders in library grid
- Empty state illustrations (e.g., "No active quizzes" graphic)

**User Quiz View**:
- Small hero section (h-48) with abstract geometric pattern for waiting lobby
- Question screens: No images (focus on text clarity)
- Results screen: Confetti SVG illustration for top performers

**Image Placement**:
- Lobby: Background pattern (subtle, low opacity)
- Empty states: Centered illustrations (max-w-sm)
- Profile avatars: Circular (w-10 h-10 for lists, w-16 h-16 for results)

---

## Accessibility

- High contrast text throughout (WCAG AA minimum)
- Focus visible states with 2px outline
- Keyboard navigation for all interactive elements
- Screen reader labels for icons and real-time updates
- Clear error messages with icon indicators
- Minimum touch target size: 44x44px for mobile

---

**Design Differentiation**: Admin interface uses dashboard patterns with data density; User interface mimics gamified quiz platforms with large, tappable elements and minimal distraction.