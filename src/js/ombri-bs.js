/**
 * Ombri's Bootstrap add-on: Bootstrap's scripts that only some pages use, so the shared bundle stays light.
 * Modals, offcanvas panels, tabs and pills, toasts, dismissible alerts, toggle buttons, carousels and scrollspy.
 * The build adds js/ombri-bs.min.js, after js/ombri.min.js, to every page whose markup or script uses one of
 * them (tools/build.mjs, bootstrapAddOn). The rest of Bootstrap's scripts are in the shared bundle
 * (components/bootstrap.js); this file adds its parts to the same window.bootstrap.
 *
 * It reuses Bootstrap's shared internals from the shared bundle (Ombri.bootstrapParts), so load it after
 * js/ombri.min.js; the build swaps them in (tools/build.mjs, sharedBootstrap).
 *
 * Written your own page with a modal or tabs? The build sees it and adds this file. Building pages another way,
 * add <script src="js/ombri-bs.min.js"></script> after ombri.min.js wherever these parts are used.
 */
import Alert from 'bootstrap/js/dist/alert';
import Button from 'bootstrap/js/dist/button';
import Carousel from 'bootstrap/js/dist/carousel';
import Modal from 'bootstrap/js/dist/modal';
import Offcanvas from 'bootstrap/js/dist/offcanvas';
import ScrollSpy from 'bootstrap/js/dist/scrollspy';
import Tab from 'bootstrap/js/dist/tab';
import Toast from 'bootstrap/js/dist/toast';

window.bootstrap = Object.assign(window.bootstrap || {}, { Alert, Button, Carousel, Modal, Offcanvas, ScrollSpy, Tab, Toast });
