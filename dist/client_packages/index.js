'use strict';

const SHARED_CONSTANTS = {
    HELLO_WORLD: 'HELLO WORLD!'
};

const marker_pos = new mp.Vector3(47.42, -1391.9, 27.42);
new mp.Vector3(-7.54, -1392.912, 28.77);
new mp.Vector3(39.73, -1391.9, 28.79);
const carwashing_zones = [
    {
        x: 39.73,
        y: -1391.9,
        z: 28.79
    },
    {
        x: 30.5,
        y: -1392.2,
        z: 28.78
    },
    {
        x: 22.15,
        y: -1392.54,
        z: 28.76
    },
    {
        x: 12.19,
        y: -1392.84,
        z: 28.74
    },
    {
        x: 2.46,
        y: -1392.37,
        z: 28.74
    },
    {
        x: -7.54,
        y: -1392.91,
        z: 28.77
    }
];
const clientColShape = mp.colshapes.newSphere(47.42, -1391.9, 27.42, 3);
function createMarkerAndBlip(position) {
    mp.markers.new(1, position, 4, {
        visible: true,
        color: [
            255,
            0,
            0,
            255
        ],
        dimension: 0,
        bobUpAndDown: false,
        direction: new mp.Vector3(0, 0, 0),
        rotation: new mp.Vector3(0, 0, 0)
    });
    mp.blips.new(100, position, {
        name: 'Car Washing',
        color: 3,
        shortRange: true
    });
}
mp.events.add('playerEnterColshape', (colshape)=>{
    if (colshape === clientColShape) {
        mp.game.ui.setTextComponentFormat("STRING");
        mp.game.ui.addTextComponentSubstringPlayerName("~INPUT_CONTEXT~ Для мойки автомобиля");
        mp.game.ui.displayHelpTextFromStringLabel(0, false, true, -1);
    }
});
mp.events.add('playerLeaveColshape', (colshape)=>{
    if (colshape == clientColShape) {
        mp.game.ui.clearHelp(false);
    }
});
createMarkerAndBlip(marker_pos);
//-----------------------------------------------------------------------------
let currentWashIndex = 0;
let isWashingActive = false;
let controlBlockInterval = null;
let price = 10000;
mp.keys.bind(69, true, ()=>{
    if (isWashingActive) return;
    const player = mp.players.local;
    if (!player) {
        throw new Error('Игрок не найден');
    }
    const distance = mp.game.gameplay.getDistanceBetweenCoords(player.position.x, player.position.y, player.position.z, marker_pos.x, marker_pos.y, marker_pos.z, true);
    if (distance < 3) {
        let vehicle = mp.players.local.vehicle;
        if (!vehicle) {
            return mp.game.graphics.notify("Сядьте в машину");
        }
        mp.events.callRemote('paymentWashing', price);
        currentWashIndex = 0;
        isWashingActive = true;
        startContinuousControlBlocking();
        startWashing(player);
    }
});
async function startWashing(player) {
    if (!isWashingActive || currentWashIndex >= carwashing_zones.length) return;
    let vehicles = mp.players.local.vehicle;
    let handle = vehicles.handle;
    const dirtPerPoint = 15 / carwashing_zones.length;
    const currentDirtLevel = vehicles.getDirtLevel();
    const pointMinusDirt = Math.max(0, currentDirtLevel - dirtPerPoint);
    if (pointMinusDirt <= 0) {
        vehicles.setDirtLevel(0);
        return;
    }
    const point = carwashing_zones[currentWashIndex];
    player.clearTasks();
    player.taskVehicleDriveToCoord(handle, point.x, point.y, point.z, 3, 15, 786603, 786603, 1, 15);
    startPointChecking(player, pointMinusDirt, vehicles);
}
async function startPointChecking(player, pointMinusDirt, vehicles) {
    const checkInterval = setInterval(()=>{
        if (!isWashingActive || currentWashIndex >= carwashing_zones.length) {
            clearInterval(checkInterval);
            return;
        }
        const currentPoint = carwashing_zones[currentWashIndex];
        const distance = mp.game.gameplay.getDistanceBetweenCoords(player.position.x, player.position.y, player.position.z, currentPoint.x, currentPoint.y, currentPoint.z, true);
        if (distance < 5) {
            currentWashIndex++;
            if (currentWashIndex < carwashing_zones.length) {
                // Едем к следующей точке
                vehicles.setDirtLevel(pointMinusDirt);
                startWashing(player);
            } else {
                // Все точки пройдены
                vehicles.setDirtLevel(0);
                mp.game.graphics.notify("Мойка завершена!");
                isWashingActive = false;
                enableControls();
            }
            clearInterval(checkInterval);
        }
    }, 500);
}
function startContinuousControlBlocking() {
    if (controlBlockInterval) {
        clearInterval(controlBlockInterval);
    }
    controlBlockInterval = setInterval(()=>{
        if (!isWashingActive) {
            stopControlBlocking();
            return;
        }
        disableAllControls();
    }, 50);
}
function stopControlBlocking() {
    if (controlBlockInterval) {
        clearInterval(controlBlockInterval);
        controlBlockInterval = null;
    }
    enableControls();
}
function disableAllControls() {
    mp.game.controls.disableControlAction(0, 71, true);
    mp.game.controls.disableControlAction(0, 72, true);
    mp.game.controls.disableControlAction(0, 59, true);
    mp.game.controls.disableControlAction(0, 60, true);
    mp.game.controls.disableControlAction(0, 76, true);
    mp.game.controls.disableControlAction(0, 75, true);
    mp.game.controls.disableControlAction(0, 32, true);
    mp.game.controls.disableControlAction(0, 33, true);
    mp.game.controls.disableControlAction(0, 34, true);
    mp.game.controls.disableControlAction(0, 35, true);
}
function enableControls() {
    mp.game.controls.enableControlAction(0, 71, true);
    mp.game.controls.enableControlAction(0, 72, true);
    mp.game.controls.enableControlAction(0, 59, true);
    mp.game.controls.enableControlAction(0, 60, true);
    mp.game.controls.enableControlAction(0, 76, true);
    mp.game.controls.enableControlAction(0, 75, true);
    mp.game.controls.enableControlAction(0, 32, true);
    mp.game.controls.enableControlAction(0, 33, true);
    mp.game.controls.enableControlAction(0, 34, true);
    mp.game.controls.enableControlAction(0, 35, true);
}
mp.events.add('setDirtOnCar', (vehicleId)=>{
    setTimeout(()=>{
        const vehicle = mp.vehicles.at(vehicleId);
        if (vehicle) {
            vehicle.setDirtLevel(15);
        }
    }, 500);
});

mp.events.add('playerReady', ()=>{
    mp.console.logInfo(`${mp.players.local.name} is ready!`);
    mp.console.logInfo(SHARED_CONSTANTS.HELLO_WORLD);
    mp.players.local.customProperty = 1;
    mp.console.logInfo(`customProperty: ${mp.players.local.customProperty}`);
    mp.players.local.customMethod = ()=>{
        mp.console.logInfo(`customMethod called.`);
    };
    mp.players.local.customMethod();
});
