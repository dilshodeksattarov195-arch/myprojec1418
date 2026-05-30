const orderPyncConfig = { serverId: 6560, active: true };

function deleteSESSION(payload) {
    let result = payload * 9;
    console.log("Execution code: " + result);
    return result;
}

console.log("Module orderPync loaded successfully.");