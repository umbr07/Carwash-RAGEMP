mp.events.addCommand('position', (player) => {
	let pos = player.position;
    player.outputChatBox(`Ваша позици: X: ${pos.x.toFixed(2)}, Y: ${pos.y.toFixed(2)}, Z: ${pos.z.toFixed(2)}`);
}); 

mp.events.addCommand('tp', (player, _, x: string, y: string, z: string)=>{		
	if(!x && !y && !z){
		return player.outputChatBox("Введите все координаты")
	} else {
		const pos = new mp.Vector3(parseFloat(x), parseFloat(y), parseFloat(z))
		player.position = pos;
		player.notify("Успешная телепортация");
	}
}) 

mp.events.addCommand('hp', (player, _, he: string) => {
	player.health = parseInt(he);
}) 

mp.events.addCommand('cv', (player: PlayerMp, _, modelHash: string) => {
	const vehiclePlayer = mp.vehicles.new(mp.joaat(modelHash), player.position, {
		numberPlate: 'Admin',
		color: [[255, 0, 0], [0, 0, 0]]
	})
	player.putIntoVehicle(vehiclePlayer, 0);
	player.call('setDirtOnCar', [vehiclePlayer.id])
}) 

mp.events.addCommand("setmoney", (player: PlayerMp, _, money: string) => {
	if(!money){
		const currentMoney = player.getVariable('money') || 0;
		player.outputChatBox(`Ваш баланс: ${currentMoney}`)
	}

	const cash = parseInt(money);

	if (isNaN(cash) || cash < 0) {
        player.outputChatBox(`~r~Ошибка: введите корректную сумму!`);
        return;
    }

	player.setVariable('money', cash);

	player.outputChatBox(`Деньги установлены: ${cash}`)

	player.call('updateMoneyHud', [cash]);
})

mp.events.addCommand('balance', (player: PlayerMp) => {
	const currentMoney = player.getVariable('money') || 0;
	player.outputChatBox(`Ваш баланс: ${currentMoney}`)
})
