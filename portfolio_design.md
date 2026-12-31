# Linh Pham Portfolio Design

Still needed: real photos, a resume link, a phone layout (it is desktop only, 1280 px), lab approval for Spot details, and a hosted version.

## Chosen: Night sky (Dec 29, 2026, evening)

The night sky design was chosen. It is now a static site (index.html and styles.css) that fits phone and desktop: an animated sky with three stars that jump to the projects, then tools, education and contact.

The projects are now a resume-style Experience section (dates on the left, role, short bullets and a tool line on the right): PolySec Lab (with 18 safety checks, 45 automated checks, 14 → 0), IRLab (with the voice-to-Spot signal path), CYOBot and ML research. Mail-Sherlock sits under Projects. Titles, dates and numbers follow master_resume.tex. Still to do: lab approval for Spot details, photos, resume link, deploy to Vercel. The older notes below are kept for reference, and "no design has been chosen" no longer applies.

## New animated demos (Dec 29, 2026, later the same day)

Base link (private): https://claude.ai/artifact/NzSwcT6BtQ1qnhogJZCoPB

- Design 7, Night sky (add #play-Stars): flowing night-blue and gold strokes; pick a star to read a project.
- Design 8, Dusk walk (add #play-Dusk): drag a slider to walk a robot to three lanterns.
- Design 9, Build the robot (add #play-Build): attach three floating parts, one per project.

All three are desktop only (1280 x 900). No design has been chosen yet.

## Older option: interactive map (design 5)

Design 5 on the canvas. Written Dec 29, 2026.
Demo (private): https://claude.ai/artifact/NzSwcT6BtQ1qnhogJZCoPB#play-Live

## 1. The idea

The visitor leads a small robot around a map. The robot follows a target and stops when the GPS signal is lost. This shows Linh's Spot GPS work before the visitor reads anything.

**Goal:** in about 30 seconds, a hiring manager should understand three things.

1. She works on robots that move.
2. She cares about stopping safely.
3. She can explain a real bug and its fix.

**Target roles:** Robotics Deployment Engineer, Robotics Applications Engineer, Implementation Engineer.

## 2. Page layout

One centered column, at most 1000 px wide, in this order:

```
+--------------------------------------------------+
| Linh Pham                              Email me  |
| Robotics software engineer. Try leading my robot.|
+--------------------------------------------------+
|                                                  |
|                 MAP (click to play)              |
|            robot  . . . . . .   (target)         |
|                                                  |
+--------------------------------------------------+
| Status text                   [Cut the GPS signal]|
| Note: simple animation, not the real robot code  |
+--------------------------------------------------+
| [Spot GPS] [Voice Spot] [Mail-Sherlock]          |
| Project story                  Project photo     |
+--------------------------------------------------+
```

## 3. Visual style

The look is a paper field map: calm, flat, and easy to read. It uses no gradients, shadows, or icons for decoration.

### Colors

| Use | Color |
|---|---|
| Page background | `#f4f3ec` (warm paper) |
| Text, robot, borders | `#1d2b22` (dark green) |
| Target, stopped robot, link hover | `#c2491d` (rust orange) |
| Map background | `#fbfaf5` |
| Grid lines | `#e3e1d3` |
| Small gray text | `#4a5a4f` |
| Photo placeholder | `#e6e4d8` |

Rust orange is rare on purpose. It marks the target and the stop state.

### Type

Font: **IBM Plex Sans**, weights 400 and 600.

| Element | Size |
|---|---|
| Name | 52 px, semibold |
| Tagline | 21 px |
| Project title | 28 px, semibold |
| Body | 17 px |
| Notes and dates | 14 to 15 px |

## 4. Interactive parts

### 4.1 Map

- Shape: 1000 x 520 drawing units. It scales with the screen.
- **Target:** an orange dot with a dashed ring. The ring is the 2 m follow distance (120 units).
- **Robot:** a simple rounded body with four legs and one front dot. It turns to face the target. It is an original drawing, not a copy of Spot.
- **Trail:** a dotted line of the last 90 positions.
- **Click:** the target jumps to that point.
- **Keyboard:** Tab to the map and press Enter. The target moves through 4 preset points.
- **Start:** the robot begins at the lower left and walks toward the target when the page opens.

### 4.2 Robot behavior

| State | When | What the visitor sees |
|---|---|---|
| Following | Target is farther than 2 m | "Following the target" |
| Holding | Robot reaches the ring | "Holding 2 m behind" |
| Waiting | GPS was cut less than 2 s ago | "GPS lost. Waiting up to 2 seconds." |
| Stopped | GPS was cut 2 s ago or more | "Stopped. The GPS data is too old." Robot turns orange |

The 2 second limit comes from her project: position data older than 2 seconds is dropped.

### 4.3 GPS button

- Label switches between **Cut the GPS signal** and **Restore the GPS signal**.
- It is outlined when the signal is on and solid dark when it is off.
- It is 48 px tall, so it is easy to tap.

### 4.4 Project tabs

Three pill buttons. The selected one is solid dark. Clicking a tab changes the story below without leaving the page.

| Tab | Story |
|---|---|
| Spot GPS navigation | ROS 2 controller in Python. A stop command was sent on every cycle. After the fix, repeats in testing went from 14 to 0. |
| Voice-controlled Spot | Team of five. She did the robot side: the driver and the command checks. |
| Mail-Sherlock | Team of two. 140+ users. She fixed a privacy bug. |

## 5. Example visit

1. A recruiter opens the page and sees the robot walking toward the orange dot.
2. They click across the map. The robot turns and follows.
3. While it walks, they click **Cut the GPS signal**. It stops about 2 seconds later and turns orange.
4. They restore the signal. It follows again.
5. They scroll down and read how she fixed the standing and sitting bug.

## 6. Writing rules

- Use short, plain sentences in first person.
- Say "designed to follow". A full outdoor follow has not happened yet.
- Show the team size on team projects.
- Label the map as an animation, not real footage or real code.
- Do not use the LEGO logo or bricks.

## 7. Phones and accessibility

**Built in:**
- The header, button row, and tabs wrap on narrow screens.
- The map shrinks with the screen.
- Status changes are announced to screen readers.
- Tabs report which one is selected.

**Not tested or not built:**
- No test on a real phone.
- No "reduce motion" setting. The robot starts moving on its own.
- No check with a real screen reader or keyboard-only visit.

## 8. Known limits

- While GPS is cut, a map click still moves the target. During the 2 second wait, the robot turns toward the new point. A real robot would not know that position. **Fix:** ignore map clicks while GPS is off.
- The photo boxes are empty.
- There is no resume download.
- It is a design prototype, not a hosted website.

## 9. Before publishing

- [ ] Get the lab director's approval for Spot details and photos.
- [ ] Confirm the facts: 14 to 0, the 2 second limit, team sizes, 140+ users.
- [ ] Add real photos. Use no real emails in the app screenshot.
- [ ] Add a resume file and a button for it.
- [ ] Fix the GPS click limit above.
- [ ] Add the reduce-motion setting.
- [ ] Test on a phone.
- [ ] Build the hosted site, for example on GitHub Pages.