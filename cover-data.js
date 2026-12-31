/* The home page cover reads its changing fields from this file.
   To update the cover, edit the values here. Nothing else needs to change.

   updated      The date shown as "Updated" on the cover.
   dates        Up to three dates to watch. Each has a date, a label, and an
                optional link. Leave the list empty to hide the row.
   featuredTake One take to feature, or null to hide it. Example:
                { title: "The title, as YouTube gives it",
                  source: "The channel name",
                  href: "https://www.youtube.com/watch?v=..." }
*/
window.COVER = {
  updated: "30 Dec 2026",
  dates: [
    { date: "3 Jan 2027", label: "New Congress opens", href: "after-the-wave.html" },
    { date: "19 Mar 2027", label: "Next funding deadline", href: "after-the-wave.html" },
    { date: "12 Apr 2027", label: "First 100 days end", href: "after-the-wave.html" }
  ],
  featuredTake: null
};
