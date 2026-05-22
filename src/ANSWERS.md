# 1. How to run

Install dependencies:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

# 2. Stack & design choices

I chose React with Vite because React makes live UI updates simple and keeps the application modular using reusable components. Vite was chosen because it provides a lightweight setup and very fast development experience.

One design decision was using a responsive CSS grid layout for the tip percentage section so the buttons automatically adapt across screen sizes instead of overflowing.

Another design decision was separating the app into two visual sections: inputs on the left and results on the right. This keeps the calculated values visible and easy to scan while the user types.

# 3. Responsive & accessibility

On smaller mobile screens, the layout switches into a single-column design with larger touch-friendly controls. On larger desktop screens, the app uses a two-column layout for better use of horizontal space.

For accessibility, visible focus states were added for keyboard users and semantic labels were used for all input fields.

One accessibility improvement I did not fully implement was advanced screen reader announcements for validation updates due to time constraints.

# 4. AI usage

I used ChatGPT to:
- brainstorm component structure
- improve validation logic
- refine responsive CSS behavior
- improve documentation wording

One AI-generated suggestion originally used fixed-width layouts for the tip buttons. I changed this to a responsive CSS grid using auto-fit and minmax so the layout adapts better on smaller screens.

# 5. Honest gap

With additional time, I would improve animation polish and further refine mobile keyboard interaction behavior during input focus.