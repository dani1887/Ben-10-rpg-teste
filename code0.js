gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects1= [];
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects2= [];
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects3= [];
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects1= [];
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects2= [];
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects3= [];
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects1= [];
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects2= [];
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects3= [];
gdjs.Game_32SceneCode.GDMoveJoystickObjects1= [];
gdjs.Game_32SceneCode.GDMoveJoystickObjects2= [];
gdjs.Game_32SceneCode.GDMoveJoystickObjects3= [];
gdjs.Game_32SceneCode.GDXLR8Objects1= [];
gdjs.Game_32SceneCode.GDXLR8Objects2= [];
gdjs.Game_32SceneCode.GDXLR8Objects3= [];
gdjs.Game_32SceneCode.GDFourArmsObjects1= [];
gdjs.Game_32SceneCode.GDFourArmsObjects2= [];
gdjs.Game_32SceneCode.GDFourArmsObjects3= [];
gdjs.Game_32SceneCode.GDCity_9595RoadObjects1= [];
gdjs.Game_32SceneCode.GDCity_9595RoadObjects2= [];
gdjs.Game_32SceneCode.GDCity_9595RoadObjects3= [];
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects1= [];
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects2= [];
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects3= [];
gdjs.Game_32SceneCode.GDCity_9595PropObjects1= [];
gdjs.Game_32SceneCode.GDCity_9595PropObjects2= [];
gdjs.Game_32SceneCode.GDCity_9595PropObjects3= [];
gdjs.Game_32SceneCode.GDAnomalyObjects1= [];
gdjs.Game_32SceneCode.GDAnomalyObjects2= [];
gdjs.Game_32SceneCode.GDAnomalyObjects3= [];
gdjs.Game_32SceneCode.GDMission_9595TextObjects1= [];
gdjs.Game_32SceneCode.GDMission_9595TextObjects2= [];
gdjs.Game_32SceneCode.GDMission_9595TextObjects3= [];


gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWall_95959595ObstacleObjects1Objects = Hashtable.newFrom({"Wall_Obstacle": gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlant_95959595ObstacleObjects1Objects = Hashtable.newFrom({"Plant_Obstacle": gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1ObjectsGDgdjs_9546Game_959532SceneCode_9546GDXLR8Objects1ObjectsGDgdjs_9546Game_959532SceneCode_9546GDFourArmsObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1, "XLR8": gdjs.Game_32SceneCode.GDXLR8Objects1, "FourArms": gdjs.Game_32SceneCode.GDFourArmsObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAnomalyObjects1Objects = Hashtable.newFrom({"Anomaly": gdjs.Game_32SceneCode.GDAnomalyObjects1});
gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDXLR8Objects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDXLR8Objects2[i].getVariableNumber(gdjs.Game_32SceneCode.GDXLR8Objects2[i].getVariables().getFromIndex(0)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDXLR8Objects2[k] = gdjs.Game_32SceneCode.GDXLR8Objects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDXLR8Objects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDXLR8Objects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects2[i].returnVariable(gdjs.Game_32SceneCode.GDXLR8Objects2[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDXLR8Objects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariableNumber(gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDXLR8Objects1[k] = gdjs.Game_32SceneCode.GDXLR8Objects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDXLR8Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDXLR8Objects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].getBehavior("TopDownMovement").setMaxSpeed(200);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].returnVariable(gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


};gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDFourArmsObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDFourArmsObjects2[i].getVariableNumber(gdjs.Game_32SceneCode.GDFourArmsObjects2[i].getVariables().getFromIndex(0)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDFourArmsObjects2[k] = gdjs.Game_32SceneCode.GDFourArmsObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDFourArmsObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDFourArmsObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects2[i].returnVariable(gdjs.Game_32SceneCode.GDFourArmsObjects2[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDFourArmsObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariableNumber(gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDFourArmsObjects1[k] = gdjs.Game_32SceneCode.GDFourArmsObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDFourArmsObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDFourArmsObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getBehavior("Scale").setScaleX(1);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getBehavior("Scale").setScaleY(1);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].returnVariable(gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


};gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Plant_Obstacle"), gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Wall_Obstacle"), gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWall_95959595ObstacleObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlant_95959595ObstacleObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Mission_Text"), gdjs.Game_32SceneCode.GDMission_9595TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", true);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMission_9595TextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMission_9595TextObjects1[i].getBehavior("Text").setText("Find the anomaly!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "1");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("XLR8");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].activateBehavior("SmoothCamera", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "2");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("FourArms");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].activateBehavior("SmoothCamera", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "3");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Ben");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Anomaly"), gdjs.Game_32SceneCode.GDAnomalyObjects1);
gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1ObjectsGDgdjs_9546Game_959532SceneCode_9546GDXLR8Objects1ObjectsGDgdjs_9546Game_959532SceneCode_9546GDFourArmsObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAnomalyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDAnomalyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Mission_Text"), gdjs.Game_32SceneCode.GDMission_9595TextObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMission_9595TextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMission_9595TextObjects1[i].getBehavior("Text").setText("Anomaly found!");
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDAnomalyObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDAnomalyObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("XLR8"), gdjs.Game_32SceneCode.GDXLR8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "XLR8");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDXLR8Objects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariableNumber(gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDXLR8Objects1[k] = gdjs.Game_32SceneCode.GDXLR8Objects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDXLR8Objects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDXLR8Objects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].getBehavior("TopDownMovement").setMaxSpeed(400);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDXLR8Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDXLR8Objects1[i].returnVariable(gdjs.Game_32SceneCode.GDXLR8Objects1[i].getVariables().getFromIndex(0)).setNumber(3);
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FourArms"), gdjs.Game_32SceneCode.GDFourArmsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "FourArms");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDFourArmsObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariableNumber(gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDFourArmsObjects1[k] = gdjs.Game_32SceneCode.GDFourArmsObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDFourArmsObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDFourArmsObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getBehavior("Scale").setScaleX(1.5);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getBehavior("Scale").setScaleY(1.5);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFourArmsObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFourArmsObjects1[i].returnVariable(gdjs.Game_32SceneCode.GDFourArmsObjects1[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.Game_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects1.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects2.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects3.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects1.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects2.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects3.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects1.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects2.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects3.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects1.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects2.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects3.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects1.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects2.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects3.length = 0;

gdjs.Game_32SceneCode.eventsList2(runtimeScene);
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects1.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects2.length = 0;
gdjs.Game_32SceneCode.GDGround_9595TilemapObjects3.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDWall_9595ObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlant_9595ObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMoveJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects1.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects2.length = 0;
gdjs.Game_32SceneCode.GDXLR8Objects3.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects1.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects2.length = 0;
gdjs.Game_32SceneCode.GDFourArmsObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595RoadObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595BuildingObjects3.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects1.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects2.length = 0;
gdjs.Game_32SceneCode.GDCity_9595PropObjects3.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects1.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects2.length = 0;
gdjs.Game_32SceneCode.GDAnomalyObjects3.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects1.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects2.length = 0;
gdjs.Game_32SceneCode.GDMission_9595TextObjects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
