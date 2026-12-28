/*
Copyright 2026 The Matrix.org Foundation C.I.C.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import {Maturity, Platform, WebsiteLink} from "../types.js";
import {Link} from "../../Link.js"

/**
 * Information on how to deep link to a given matrix client.
 */
export class Gomuks {
    get id() { return "app.gomuks"; }
    get name() { return "gomuks"; }
    get icon() { return "images/client-icons/gomuks.png"; }
    get appleAssociatedAppId() { return "VY6ZT97RVU.app.gomuks.ios"; }
    get author() { return "Tulir"; }
    get homepage() { return "https://github.com/gomuks/gomuks"; }
    get platforms() {
        return [
            Platform.Android, Platform.iOS,
            Platform.Windows, Platform.macOS, Platform.Linux,
            Platform.DesktopWeb,
        ];
    }
    get description() { return "A Matrix client written in Go with various different frontends"; }
    getMaturity(platform) { return Maturity.Stable; }
    getDeepLink(platform, link) {
        const uri = Link.toMatrixUri(link);
        if (uri && platform === Platform.DesktopWeb) {
            return `https://demo.gomuks.app/#/uri/${encodeURIComponent(uri)}`;
        }
        return uri;
    }
    canInterceptMatrixToLinks(platform) { return false; }

    getLinkInstructions(platform, link) {}
    getCopyString(platform, link) {}

    getInstallLinks(platform) {
        switch (platform) {
            case Platform.iOS: return [new WebsiteLink("https://testflight.apple.com/join/4KKmGSqm")];
            default: return [new WebsiteLink("https://docs.mau.fi/gomuks/installation.html")];
        }
    }

    getPreferredWebInstance(link) {}
}
