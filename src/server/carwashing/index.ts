const someColShape = mp.colshapes.newSphere(47.42, -1391.90, 27.42, 3); 

function playerEnterColshape(player: PlayerMp, colshape: ColshapeMp){
    if(someColShape === colshape){
        player.call('showInteractionHint', ['Для взаимодействия нажмите E']);
    }
}

function playerLeaveColshape(player: PlayerMp, colshape: ColshapeMp){
    if(someColShape === colshape){
        player.call('hideInteractionHint');
    }
}

mp.events.add('paymentWashing', (player: PlayerMp, price: number)=>{
    const currentMoney = player.getVariable('money');
    const newBalance = currentMoney - price;
    player.setVariable('money', newBalance);

    player.outputChatBox(`Ваш текущий баланс: ${newBalance}`)
})

mp.events.add("playerEnterColshape", playerEnterColshape);
mp.events.add("playerLeaveColshape", playerLeaveColshape);