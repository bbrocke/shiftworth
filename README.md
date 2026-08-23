# ShiftWorth

ShiftWorth is a second-job income and workload planner. It helps users compare estimated take-home pay, employment costs, monthly surplus, and time commitments before accepting additional work.

## Current foundation

The first version includes:

- Current-job and potential second-job inputs
- Estimated monthly take-home pay
- Monthly work-cost and essential-expense inputs
- Usable second-job income and monthly-surplus results
- Total weekly-hours comparison
- Responsive layout for phones and computers

The calculations are planning estimates and are not tax or financial advice.

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4

## Run locally

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Clone this repository and open its folder in a terminal.
3. Install the packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in a browser.

## Project structure

```text
src/
├── app/                      # Page, shared layout, and global styles
├── components/calculator/    # Interactive calculator interface
├── lib/                      # Reusable calculation functions
└── types/                    # Shared TypeScript data shapes
```

## Planned next steps

- Add input validation and clearer error messages
- Compare more than one second-job scenario
- Add workload and recovery warnings
- Add charts for income and time comparisons
- Save scenarios in the browser
- Add CSV export

## License

This project is licensed under the MIT License.
