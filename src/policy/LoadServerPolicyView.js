/*
Copyright 2020 The Matrix.org Foundation C.I.C.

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

import {TemplateView} from "../utils/TemplateView.js";

export class LoadServerPolicyView extends TemplateView {
    render(t, vm) {
        return t.div({className: "LoadServerPolicyView card"}, [
            t.div({className: {spinner: true, hidden: vm => !vm.loading}}),
            t.div({className: "message"}, [
                t.h2(vm => vm.message),
                t.div({className: {hidden: vm => !vm.policyUrl}}, [
                    t.p(["This link was provided by the homeserver and leads to ", t.strong(vm => vm.policyOrigin || ""), ":"]),
                    t.p(t.code(vm => vm.policyUrl || "")),
                    t.a({
                        href: vm => vm.policyUrl || false,
                        rel: "noopener noreferrer",
                        className: "primary fullwidth",
                    }, "Continue to privacy policy"),
                ]),
            ]),
        ]);
    }
}
