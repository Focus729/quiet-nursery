# Quiet Nursery

[Open the interactive room](https://focus729.github.io/quiet-nursery/)

A bilingual Three.js nursery with 66 checklist entries and 165 retailer listings for Saint Petersburg. Preview all items or mark purchases to furnish your room. Model selections and purchase status are stored in the current browser. Prices are illustrative snapshots. Retailer photos are excluded.

## Run and release

Open index.html in Chrome or Edge. WebGL 2 enables 3D. No build, environment variables or server required. To regenerate room.js, install three@0.187.0 and esbuild@0.28.2 locally and run npx esbuild scene.js --bundle --minify --outfile=room.js. See THREE-LICENSE.txt.

Before pushing, test preview, ownership, selection, persistence, language switching and mobile layout. GitHub Pages serves the root of main on push. Verify the Pages build commit and test the public URL. Roll back by reverting the affected commit and pushing the revert to main.
