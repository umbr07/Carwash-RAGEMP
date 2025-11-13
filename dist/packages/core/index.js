'use strict';

var path = require('path');
var dotenv = require('dotenv');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var path__default = /*#__PURE__*/_interopDefaultLegacy(path);

dotenv.config({
    path: path__default["default"].resolve('.env')
});

mp.events.addCommand('position', (player)=>{
    let pos = player.position;
    player.outputChatBox(`Ваша позици: X: ${pos.x.toFixed(2)}, Y: ${pos.y.toFixed(2)}, Z: ${pos.z.toFixed(2)}`);
}); // Узнать позицию игрока
mp.events.addCommand('tp', (player, _, x, y, z)=>{
    if (!x && !y && !z) {
        return player.outputChatBox("Введите все координаты");
    } else {
        const pos = new mp.Vector3(parseFloat(x), parseFloat(y), parseFloat(z));
        player.position = pos;
        player.notify("Успешная телепортация");
    }
}) // Телепортироваться по коордианатм
;
mp.events.addCommand('hp', (player, _, he)=>{
    player.health = parseInt(he);
}) // Изменение HP игрока
;
mp.events.addCommand('cv', (player, _, modelHash)=>{
    const vehiclePlayer = mp.vehicles.new(mp.joaat(modelHash), player.position, {
        numberPlate: 'Admin',
        color: [
            [
                255,
                0,
                0
            ],
            [
                0,
                0,
                0
            ]
        ]
    });
    player.putIntoVehicle(vehiclePlayer, 0);
    player.call('setDirtOnCar', [
        vehiclePlayer.id
    ]);
});
mp.events.addCommand("setmoney", (player, _, money)=>{
    if (!money) {
        const currentMoney = player.getVariable('money') || 0;
        player.outputChatBox(`Ваш баланс: ${currentMoney}`);
    }
    const cash = parseInt(money);
    if (isNaN(cash) || cash < 0) {
        player.outputChatBox(`~r~Ошибка: введите корректную сумму!`);
        return;
    }
    player.setVariable('money', cash);
    player.outputChatBox(`Деньги установлены: ${cash}`);
    player.call('updateMoneyHud', [
        cash
    ]);
});
mp.events.addCommand('balance', (player)=>{
    const currentMoney = player.getVariable('money') || 0;
    player.outputChatBox(`Ваш баланс: ${currentMoney}`);
});

const someColShape = mp.colshapes.newSphere(47.42, -1391.9, 27.42, 3);
function playerEnterColshape(player, colshape) {
    if (someColShape === colshape) {
        player.call('showInteractionHint', [
            'Для взаимодействия нажмите E'
        ]);
    }
}
function playerLeaveColshape(player, colshape) {
    if (someColShape === colshape) {
        player.call('hideInteractionHint');
    }
}
mp.events.add('paymentWashing', (player, price)=>{
    const currentMoney = player.getVariable('money');
    const newBalance = currentMoney - price;
    player.setVariable('money', newBalance);
    player.outputChatBox(`Ваш текущий баланс: ${newBalance}`);
});
mp.events.add("playerEnterColshape", playerEnterColshape);
mp.events.add("playerLeaveColshape", playerLeaveColshape);

const SHARED_CONSTANTS = {
    HELLO_WORLD: 'HELLO WORLD!'
};

mp.events.add('playerReady', (player)=>{
    console.log(`${player.name} is ready!`);
    player.customProperty = 1;
    player.customMethod = ()=>{
        console.log('customMethod called.');
    };
    player.customMethod();
});
console.log(SHARED_CONSTANTS.HELLO_WORLD);
