# An OpenRCT2 plugin to help achieve your objective!

A multi-tab plugin that helps monitor your objective progress and various other park statistics that aren't normally visible in-game. There are other plugins that can do many of the same things this one does, but mine combines a lot of the tasks that I find useful into one place - as well as some features that I couldn't find in other plugins.

Main features:
* Show scenario objective and how much progress you've made
* Manage ride prices, park entrance fee and food/drink/merch prices
* Show park award eligibility
* Show ride stat requirements and which rides meet them

<img src="https://raw.githubusercontent.com/MarkAlliban/openrct2-objective-assistant/main/screenshots/tab3.png" width="400"> <img src="https://raw.githubusercontent.com/MarkAlliban/openrct2-objective-assistant/main/screenshots/tab5.png" width="400"> <img src="https://raw.githubusercontent.com/MarkAlliban/openrct2-objective-assistant/main/screenshots/tab6.png" width="400"> <img src="https://raw.githubusercontent.com/MarkAlliban/openrct2-objective-assistant/main/screenshots/tab7.png" width="400">

**Tab 1: Objective progress summary**
* Shows current objective and how far you've progressed towards it.
* Button to proceed to the most relevant analysis tab.

**Tab 2: Guest number objectives**
* Shows current guest count, guest target, and soft guest cap (current / potential including closed/broken down rides).
* If soft guest cap changes, it will indicate this before the game picks up on it (next in-game day).
* List of rides, stalls and facilities, and how much each one contributes to the soft guest cap.

**Tab 3: Park value objectives**
* Current park value and scenario target.
* List of rides and number of guests, and how much each one contributes to park value.
* "Base" shows the value of that ride before guest count is taken into account.
* "Value" shows the actual contribution to park value.
* NB. since the guest count isn't exposed by the plugin API, we calculate it ourselves, so it may be a bit inaccurate.

**Tab 4: Coaster-building objectives**
* How many qualifying coasters are required and how many are completed.
* Which types have been built; any duplicate types are coloured orange.

**Tab 5: Ride prices**
* Maximise your monthly ride ticket income.
* The current price is shown first: green means maximum, red too much to ride, orange too low. Black is OK but not optimal.
* Choice of price strategy: max price, low price, or free. Free transport rides are unaffected.
* "Auto prices" will auto update all ride prices to the selected strategy, even if you close the plugin.
* "Auto park entrance" sets the park entrance (when scenario allows):
	* "Maximum affordable" charges the maximum guests will pay, taking guest spawning cash into account.
	* "Good value" sets it to the maximum that qualifies for "Best value park" award.
	* Auto park entrance and auto ride prices should be combined with caution! When charging a park entrance fee, maximum ride price drops significantly. It's usually better to choose to charge for either park entrance or rides - not both.

**Tab 6: Food and merch prices**
* Maximise your monthly food, drink and merchandise income.
* Similar to ride prices, this lets you automate stall prices.
* Higher prices means more profit, but too high prices will mean fewer sales, and people being hungry / thirsty.
* Various modes:
	* "Dymanic" adjusts prices to the current weather and is a good compromise between making sales and making profit.
	* "Recommended" takes the average annual weather, encourages food/drink sales, and profitises on merch.
	* "Sell more" encourages maximum sales volume but doesn't have as high profit margins.
	* "Price gouge" maximises profit but guests may be less likely to buy.
* Umbrellas are always set to £20 and maps to £0.70.

**Tab 7: Awards**
* Maximise your guest generation by tracking your awards progress.
* Show all available awards, their requirements, and which ones you're eligible for.
* Mouse-over each requirement to show more info.
* Awards turn green when you're eligible, and gold when you're awarded them.

**Tab 8: Stat requirements**
* Show rides stat requirements.
* Identify which rides are currently failing stat requirements.
* Improve your rides' ratings by making sure they meet all requirements.
* There are a few stat requirements which can't be properly calculated due to data not being exposed by the plugin API:
	* Number of inversions (and stat requirements that are negated by their presence)
	* Underground percentage
	* Special track features such as reversers, water sections and golf holes

**Bugs and fixes**
Since this plugin does quite a lot, it has been affected by various bugs in OpenRCT2 - some of which have been fixed, but some haven't. Using a newer version of OpenRCT2 will improve this plugin's functionality:
* Before 0.5.1: the Flying Roller Coaster didn't negate the "number of drops" stat requirements when an inversion is present.
* Before 0.5.4: the "Best staff" award didn't require one of each staff type.
* Before 0.5.7: a ride's popularity wasn't exposed to the plugin API. We used satisfaction to determine eligibility for "Most disappointing park" instead.
* Before 0.5.7: a multi-station ride's segment lengths weren't exposed to the plugin API. This is used for ride length stat requirement, and soft guest cap with "harder guest generation". We tried to calculate the first segment length by scanning the track.
* Before 0.5.7: in scenarios with the objective to build rollercoasters above a certain length, the length requirement wasn't exposed to the plugin API. We hard-code it for official scenarios, but for custom ones we can't read it.
* Still present: a ride's number of inversions isn't exposed to the plugin API. We try to calculate it ourselves by scanning the track, which can be inaccurate if the train doesn't make it through the inversion.
* Still present: a ride's underground percentage isn't exposed to the plugin API. We try to calculate it ourselves by scanning the track, which can be inaccurate, especially if the ride does multiple laps (eg. Go Karts).
* Still present: some ride types have stat requirements for having special elements (eg. water coaster must have at least 1 water piece). This is not exposed to the API. We try to calculate it ourselves by scanning the track.
* Still present: each ride's value (and its contribution to park value) is based on the number of riders in the last 5 minutes. This isn't exposed by the plugin API. We try our best to maintain it ourselves but it can be inaccurate.


## How to use

1. Download **objective-assistant.js**
2. Place it in your **OpenRCT2 plugin folder**:
	* Windows: %APPDATA%\OpenRCT2\plugin\
	* macOS: ~/Library/Application Support/OpenRCT2/plugin/
	* Linux: ~/.config/OpenRCT2/plugin/
3. Launch or restart OpenRCT2
4. Load or start a park, and open the **Objective Assistant** plugin from **Map** dropdown
