// The stylesheets every page shares, loaded up front. The Lab, workbench, About, Pricing and Collections sheets are not here: their pages'
// modules import them, so they arrive with those chunks and public pages never download them (2026-12-14).
// Each sheet sits in one cascade layer, declared in index.html: base (resets), site (chrome every page shares: header, footer,
// dialogs), lab (the route sheets), page (the public pages' own sheets), motion (motion.css alone: how every
// page moves and responds, over whatever the page sheets draw). Which rule wins therefore no longer depends on which
// file arrived first. Inside a layer the order below still counts. `npm test` checks the split and the layers.
import "./site-system.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
// After the italic: its headline cut must be the italic face declared last.
import "./newsreader.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./design-system.css";
import "./legacy-base.css";
import "./content-pages.css";
import "./inspiration.css";
import "./videos.css";
import "./library.css";
import "./home.css";
import "./atmosphere.css";
import "./account.css";
import "./connect.css";
import "./connect-button.css";
import "./global-search.css";
import "./motion.css";
