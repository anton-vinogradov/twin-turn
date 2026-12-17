# Twin Turn glossary

**English** · [Русский](ru/glossary.md) · [Design guide](README.md)

[Overview](game-design.md) · [Simultaneous turns](turn.md) · [Options](options.md) · [Balance](balance.md) · [Races](races.md)

## Squads and resources

| English | Русский | Meaning in Twin Turn |
| --- | --- | --- |
| Squad | Отряд | All units on one player’s side. |
| Unit | Юнит | A single entity that acts on the board. It can represent one fighter or a group. |
| Orc group | Группа орков | Several Orcs acting as one unit. They follow one order and lose attack power as they take damage. Only some Orc units work this way. |
| Horde | Орда | Several Orc units that grow stronger together. |
| Skill | Навык | An ability bought for the battle. It can be common to all races or specific to one. |
| Preset | Пресет | A saved selection, such as a squad of units and skills or a fortification layout. |
| HQ | Штаб | The working name for the objective. Destroying it or eliminating its entire squad captures it. |
| Bid | Ставка | A player’s preferred value for a match setting. |
| Starting budget | Стартовый бюджет | The tokens each player can spend on units, skills and information about the opponent before battle. Both get the same amount. |
| Action tokens | Токены действий | Tokens an automated unit spends to act in battle. Their source, relationship to the starting budget and replenishment are open questions. |

## Turns and control

| English | Русский | Meaning in Twin Turn |
| --- | --- | --- |
| Turn | Ход | One shared cycle of timed planning and simultaneous resolution for both players. |
| Plan | План | The orders one side selects for a turn. |
| Order | Приказ | An instruction describing what a unit should attempt, such as following a path. |
| Action | Действие | A unit’s attempt to carry out an order. A move can stop short of the ordered destination. |
| Movement step | Шаг движения | Under the proposed rules, all moving units try to advance one cell at the same time. A move can span several such steps. |
| Control mode | Режим управления | Determines who chooses the order for a unit. The same unit type supports both modes. |
| Bot | Бот | A computer opponent. It plans for one whole side using that side’s information. A script controls an individual automated unit. |
| Manual unit | Ручной юнит | A unit that can act once per shared turn on an order from its side’s player or bot. |
| Automated unit | Автоматический юнит | A unit under script control. It spends action tokens during the shared turn, has no turn of its own and accepts no manual orders. |
| Script step | Шаг скрипта | A measure of script complexity. Fewer steps allow wider vision up to a limit. How to count branches is open. |
| Player’s map | Карта игрока | The player’s view of the board. Movement and skills reveal areas hidden by the fog of war. |
| Unit vision | Обзор юнита | The area an automated unit’s script can see through the fog. The script does not share this view with the player. |
| Scouting | Разведка | Gathering information about the board or the opponent. A unit can scout by moving. Its actual path determines what terrain the player uncovers in either control mode. |
