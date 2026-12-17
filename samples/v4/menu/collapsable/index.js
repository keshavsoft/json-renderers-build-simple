import items from "./data/items.json" with { type: "json" };

window.ks.jsonRenderers.build.simple.render({
    mainKey: "form",
    subKey: "simple",
    raka: { items },
    targetHtmlId: "form-container",
    appendPosition: "replace",
    showLog: false
});

// const form = new Form({
//     columns,
//     options: formOptions,
//     actions: {
//         onSubmit: (businessObject) => {
//             // Step 1: Form v13 supplies the values as a business object.
//             const newRecord = { ...businessObject };
//         },
//         onCancel: () => {
//             document.getElementById("submit-result").textContent = "Form reset.";
//         }
//     }
// });

// form.render({
//     targetContainerId: "form-container",
//     type: "simple"
// });