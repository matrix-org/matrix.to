/*
Copyright 2020 The Matrix.org Foundation C.I.C.
Copyright 2026 Project Robius Developers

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

import {Maturity, Platform, LinkKind, WebsiteLink} from "../types.js";
import {Link} from "../../Link.js";

/**
 * Information on how to deep link to a given matrix client.
 */
export class Robrix {
    get id() { return "robrix"; }
    // The certificate is the one that Google Play signs Robrix with.
    get androidAssociatedApp() {
        return {
            packageName: "rs.robius.robrix",
            certFingerprints: [
                "7B:C4:92:F9:DE:87:4A:A3:F2:80:58:B7:F6:71:C6:41:B3:E7:4B:A5:AD:10:3C:E9:03:8E:EF:46:F7:CB:23:D5"
            ]
        };
    }
    get name() { return "Robrix"; }
    get icon() { return "images/client-icons/robrix.svg"; }
    get author() { return "Project Robius"; }
    get homepage() { return "https://robrix.app"; }
    get platforms() {
        return [
            Platform.Android, Platform.iOS,
            Platform.Windows, Platform.macOS, Platform.Linux,
        ];
    }
    get description() { return "A high-performance, customizable client for power users, written from scratch in Rust. Its signature dockable tabs let you chat in many rooms and threads side by side."; }
    getMaturity(platform) { return Maturity.Beta; }
    getDeepLink(platform, link) { return Link.toMatrixUri(link); }
    // On Android, matrix.to links only open in Robrix if the user allows that in the system settings.
    canInterceptMatrixToLinks(platform) { return false; }

    getLinkInstructions(platform, link) {
        switch (link.kind) {
            case LinkKind.User: return "Open Robrix, click on '+' and paste the user ID under 'Find people'.";
            case LinkKind.Room:
            case LinkKind.Event: return "Open Robrix, click on '+' and paste the link under 'Find and join rooms or spaces'.";
        }
    }

    getCopyString(platform, link) {
        switch (link.kind) {
            case LinkKind.User: return link.identifier;
            case LinkKind.Room:
            case LinkKind.Event: return Link.toMatrixUri(link);
        }
    }

    getInstallLinks(platform) {
        return [new WebsiteLink(`https://robrix.app/download#${platform.toLowerCase()}`)];
    }

    getPreferredWebInstance(link) {}
}
