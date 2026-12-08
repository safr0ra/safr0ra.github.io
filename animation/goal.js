(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"goal_atlas_1", frames: [[0,0,1017,278],[0,280,1012,278]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_4 = function() {
	this.initialize(ss["goal_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["goal_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(img.CachedBmp_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2560,2048);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_4();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,508.5,139), null);


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjHNSIAA6jIGPAAIAAajg");
	this.shape.setTransform(20,85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,40,170), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjHNSIAA6jIGPAAIAAajg");
	this.shape.setTransform(20,85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,40,170), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000099").s().p("AjHDIIAAmPIGPAAIAAGPg");
	this.shape.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,40,40), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_3();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,506,139), null);


// stage content:
(lib.goal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// goal
	this.instance = new lib.Symbol5();
	this.instance.setTransform(655.9,1129.5,1,1,0,0,0,254.2,69.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(334).to({_off:false},0).wait(1).to({regY:69.5,y:1106},0).wait(1).to({y:1082.6},0).wait(1).to({y:1059.2},0).wait(1).to({y:1035.85},0).wait(1).to({y:1012.45},0).wait(1).to({y:989.05},0).wait(1).to({y:965.7},0).wait(1).to({y:942.3},0).wait(1).to({y:918.9},0).wait(1).to({y:895.5},0).wait(1).to({y:872.15},0).wait(1).to({y:848.75},0).wait(1).to({y:825.35},0).wait(1).to({y:802},0).wait(1).to({y:778.6},0).wait(1).to({y:755.2},0).wait(1).to({y:731.8},0).wait(1).to({y:708.45},0).wait(1).to({y:685.05},0).wait(1).to({y:661.65},0).wait(1).to({y:638.3},0).wait(1).to({y:614.9},0).wait(1).to({y:591.5},0).wait(1).to({y:568.15},0).wait(26).to({y:590.45},0).wait(1).to({y:612.8},0).wait(1).to({y:635.15},0).wait(1).to({y:657.45},0).wait(1).to({y:679.8},0).wait(1).to({y:702.15},0).wait(1).to({y:724.45},0).wait(1).to({y:746.8},0).wait(1).to({y:769.15},0).wait(1).to({y:791.45},0).wait(1).to({y:813.8},0).wait(1).to({y:836.15},0).wait(1).to({y:858.45},0).wait(1).to({y:880.8},0).wait(1).to({y:903.15},0).wait(1).to({y:925.45},0).wait(1).to({y:947.8},0).wait(1).to({y:970.15},0).wait(1).to({y:992.45},0).wait(1).to({y:1014.8},0).wait(1).to({y:1037.15},0).wait(1).to({y:1059.45},0).wait(1).to({y:1081.8},0).wait(1).to({y:1104.15},0).wait(1).to({y:1126.5},0).wait(1));

	// start
	this.instance_1 = new lib.Symbol1();
	this.instance_1.setTransform(644.2,-84.4,1,1,0,0,0,253,69.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(24).to({_off:false},0).wait(1).to({y:-59.4},0).wait(1).to({y:-34.4},0).wait(1).to({y:-9.4},0).wait(1).to({y:15.6},0).wait(1).to({y:40.6},0).wait(1).to({y:65.6},0).wait(1).to({y:90.6},0).wait(1).to({y:115.6},0).wait(1).to({y:140.6},0).wait(1).to({y:165.6},0).wait(1).to({y:190.6},0).wait(1).to({y:215.6},0).wait(1).to({y:240.6},0).wait(1).to({y:265.6},0).wait(1).to({y:290.6},0).wait(1).to({y:315.6},0).wait(1).to({y:340.6},0).wait(1).to({y:365.6},0).wait(1).to({y:390.6},0).wait(1).to({y:415.6},0).wait(1).to({y:440.6},0).wait(1).to({y:465.6},0).wait(1).to({y:490.6},0).wait(1).to({y:515.6},0).wait(25).to({y:490.9},0).wait(1).to({y:466.25},0).wait(1).to({y:441.55},0).wait(1).to({y:416.9},0).wait(1).to({y:392.25},0).wait(1).to({y:367.55},0).wait(1).to({y:342.9},0).wait(1).to({y:318.25},0).wait(1).to({y:293.55},0).wait(1).to({y:268.9},0).wait(1).to({y:244.25},0).wait(1).to({y:219.55},0).wait(1).to({y:194.9},0).wait(1).to({y:170.2},0).wait(1).to({y:145.55},0).wait(1).to({y:120.9},0).wait(1).to({y:96.2},0).wait(1).to({y:71.55},0).wait(1).to({y:46.95},0).wait(1).to({y:22.25},0).wait(1).to({y:-2.4},0).wait(1).to({y:-27.05},0).wait(1).to({y:-51.75},0).wait(1).to({y:-76.4},0).wait(1).to({y:-101.1},0).wait(312));

	// ball
	this.instance_2 = new lib.Symbol2();
	this.instance_2.setTransform(640,512,1,1,0,0,0,20,20);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(119).to({_off:false},0).wait(1).to({x:661.65},0).wait(1).to({x:683.3},0).wait(1).to({x:705},0).wait(1).to({x:726.65},0).wait(1).to({x:748.3},0).wait(1).to({x:770},0).wait(1).to({x:791.65},0).wait(1).to({x:813.3},0).wait(1).to({x:835},0).wait(1).to({x:856.65},0).wait(1).to({x:878.3},0).wait(1).to({x:900},0).wait(1).to({x:921.65},0).wait(1).to({x:943.3},0).wait(1).to({x:965},0).wait(1).to({x:986.65},0).wait(1).to({x:1008.3},0).wait(1).to({x:1030},0).wait(1).to({x:1051.65},0).wait(1).to({x:1073.3},0).wait(1).to({x:1095},0).wait(1).to({x:1116.65},0).wait(1).to({x:1138.3},0).wait(1).to({x:1160},0).wait(1).to({x:1138.35,y:493.5},0).wait(1).to({x:1116.75,y:475.05},0).wait(1).to({x:1095.15,y:456.55},0).wait(1).to({x:1073.55,y:438.1},0).wait(1).to({x:1051.95,y:419.65},0).wait(1).to({x:1030.35,y:401.15},0).wait(1).to({x:1008.75,y:382.7},0).wait(1).to({x:987.15,y:364.25},0).wait(1).to({x:965.55,y:345.75},0).wait(1).to({x:943.95,y:327.3},0).wait(1).to({x:922.35,y:308.85},0).wait(1).to({x:900.75,y:290.35},0).wait(1).to({x:879.15,y:271.9},0).wait(1).to({x:857.55,y:253.4},0).wait(1).to({x:835.95,y:234.95},0).wait(1).to({x:814.35,y:216.5},0).wait(1).to({x:792.75,y:198},0).wait(1).to({x:771.15,y:179.55},0).wait(1).to({x:749.55,y:161.1},0).wait(1).to({x:727.95,y:142.6},0).wait(1).to({x:706.35,y:124.15},0).wait(1).to({x:684.75,y:105.7},0).wait(1).to({x:663.15,y:87.2},0).wait(1).to({x:641.55,y:68.75},0).wait(1).to({x:619.95,y:50.3},0).wait(1).to({x:599.7,y:70.8},0).wait(1).to({x:579.45,y:91.35},0).wait(1).to({x:559.2,y:111.9},0).wait(1).to({x:538.95,y:132.4},0).wait(1).to({x:518.75,y:152.95},0).wait(1).to({x:498.5,y:173.5},0).wait(1).to({x:478.25,y:194},0).wait(1).to({x:458,y:214.55},0).wait(1).to({x:437.8,y:235.1},0).wait(1).to({x:417.55,y:255.6},0).wait(1).to({x:397.3,y:276.15},0).wait(1).to({x:377.05,y:296.7},0).wait(1).to({x:356.85,y:317.2},0).wait(1).to({x:336.6,y:337.75},0).wait(1).to({x:316.35,y:358.3},0).wait(1).to({x:296.1,y:378.8},0).wait(1).to({x:275.9,y:399.35},0).wait(1).to({x:255.65,y:419.9},0).wait(1).to({x:235.4,y:440.4},0).wait(1).to({x:215.15,y:460.95},0).wait(1).to({x:194.95,y:481.5},0).wait(1).to({x:174.7,y:502},0).wait(1).to({x:154.45,y:522.55},0).wait(1).to({x:134.2,y:543.1},0).wait(1).to({x:114,y:563.65},0).wait(1).to({x:129.4,y:581.55},0).wait(1).to({x:144.85,y:599.45},0).wait(1).to({x:160.3,y:617.35},0).wait(1).to({x:175.7,y:635.25},0).wait(1).to({x:191.15,y:653.15},0).wait(1).to({x:206.6,y:671.05},0).wait(1).to({x:222,y:688.95},0).wait(1).to({x:237.45,y:706.85},0).wait(1).to({x:252.9,y:724.75},0).wait(1).to({x:268.3,y:742.65},0).wait(1).to({x:283.75,y:760.55},0).wait(1).to({x:299.2,y:778.45},0).wait(1).to({x:314.65,y:796.35},0).wait(1).to({x:330.05,y:814.25},0).wait(1).to({x:345.5,y:832.15},0).wait(1).to({x:360.95,y:850.05},0).wait(1).to({x:376.35,y:867.95},0).wait(1).to({x:391.8,y:885.85},0).wait(1).to({x:407.25,y:903.75},0).wait(1).to({x:422.65,y:921.65},0).wait(1).to({x:438.1,y:939.55},0).wait(1).to({x:453.55,y:957.45},0).wait(1).to({x:469,y:975.35},0).wait(1).to({x:488.7,y:963.05},0).wait(1).to({x:508.45,y:950.75},0).wait(1).to({x:528.2,y:938.45},0).wait(1).to({x:547.95,y:926.2},0).wait(1).to({x:567.7,y:913.9},0).wait(1).to({x:587.45,y:901.6},0).wait(1).to({x:607.2,y:889.35},0).wait(1).to({x:626.9,y:877.05},0).wait(1).to({x:646.65,y:864.75},0).wait(1).to({x:666.4,y:852.45},0).wait(1).to({x:686.15,y:840.2},0).wait(1).to({x:705.9,y:827.9},0).wait(1).to({x:725.65,y:815.6},0).wait(1).to({x:745.4,y:803.35},0).wait(1).to({x:765.1,y:791.05},0).wait(1).to({x:784.85,y:778.75},0).wait(1).to({x:804.6,y:766.45},0).wait(1).to({x:824.35,y:754.2},0).wait(1).to({x:844.1,y:741.9},0).wait(1).to({x:863.85,y:729.6},0).wait(1).to({x:883.6,y:717.35},0).wait(1).to({x:903.3,y:705.05},0).wait(1).to({x:923.05,y:692.75},0).wait(1).to({x:942.8,y:680.45},0).wait(1).to({x:962.55,y:668.2},0).wait(1).to({x:982.3,y:655.9},0).wait(1).to({x:1002.05,y:643.6},0).wait(1).to({x:1021.8,y:631.35},0).wait(1).to({x:1041.5,y:619.05},0).wait(1).to({x:1061.25,y:606.75},0).wait(1).to({x:1081,y:594.45},0).wait(1).to({x:1100.75,y:582.2},0).wait(1).to({x:1120.5,y:569.9},0).wait(1).to({x:1140.25,y:557.6},0).wait(1).to({x:1160,y:545.35},0).wait(1).to({x:1144,y:524.65},0).wait(1).to({x:1128.05,y:503.95},0).wait(1).to({x:1112.05,y:483.25},0).wait(1).to({x:1096.1,y:462.55},0).wait(1).to({x:1080.1,y:441.85},0).wait(1).to({x:1064.15,y:421.15},0).wait(1).to({x:1048.15,y:400.45},0).wait(1).to({x:1032.2,y:379.75},0).wait(1).to({x:1016.2,y:359.05},0).wait(1).to({x:1000.25,y:338.35},0).wait(1).to({x:984.25,y:317.65},0).wait(1).to({x:968.3,y:297},0).wait(1).to({x:952.35,y:276.3},0).wait(1).to({x:936.35,y:255.6},0).wait(1).to({x:920.4,y:234.9},0).wait(1).to({x:904.4,y:214.2},0).wait(1).to({x:888.45,y:193.5},0).wait(1).to({x:872.45,y:172.8},0).wait(1).to({x:856.5,y:152.1},0).wait(1).to({x:840.5,y:131.4},0).wait(1).to({x:824.55,y:110.7},0).wait(1).to({x:808.55,y:90},0).wait(1).to({x:792.6,y:69.3},0).wait(1).to({x:776.65,y:48.65},0).wait(1).to({x:756.7,y:58.25},0).wait(1).to({x:736.8,y:67.85},0).wait(1).to({x:716.9,y:77.45},0).wait(1).to({x:697,y:87.05},0).wait(1).to({x:677.05,y:96.65},0).wait(1).to({x:657.15,y:106.25},0).wait(1).to({x:637.25,y:115.85},0).wait(1).to({x:617.35,y:125.45},0).wait(1).to({x:597.45,y:135.05},0).wait(1).to({x:577.5,y:144.7},0).wait(1).to({x:557.6,y:154.3},0).wait(1).to({x:537.7,y:163.9},0).wait(1).to({x:517.8,y:173.5},0).wait(1).to({x:497.9,y:183.1},0).wait(1).to({x:477.95,y:192.7},0).wait(1).to({x:458.05,y:202.3},0).wait(1).to({x:438.15,y:211.9},0).wait(1).to({x:418.25,y:221.5},0).wait(1).to({x:398.35,y:231.15},0).wait(1).to({x:378.4,y:240.75},0).wait(1).to({x:358.5,y:250.35},0).wait(1).to({x:338.6,y:259.95},0).wait(1).to({x:318.7,y:269.55},0).wait(1).to({x:298.75,y:279.15},0).wait(1).to({x:278.85,y:288.75},0).wait(1).to({x:258.95,y:298.35},0).wait(1).to({x:239.05,y:307.95},0).wait(1).to({x:219.15,y:317.55},0).wait(1).to({x:199.2,y:327.2},0).wait(1).to({x:179.3,y:336.8},0).wait(1).to({x:159.4,y:346.4},0).wait(1).to({x:139.5,y:356},0).wait(1).to({x:119.6,y:365.6},0).wait(1).to({x:99.65,y:375.2},0).wait(1).to({x:79.75,y:384.8},0).wait(1).to({x:59.85,y:394.4},0).wait(1).to({x:39.95,y:404},0).wait(1).to({x:20.05,y:413.65},0).wait(96));

	// bit_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjHNSIAA6jIGPAAIAAajg");
	this.shape.setTransform(1200.95,512);

	this.instance_3 = new lib.Symbol3();
	this.instance_3.setTransform(1200.95,512,1,1,0,0,0,20,85);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.instance_3}]},130).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(130).to({_off:false},0).wait(1).to({x:1200.9,y:510},0).wait(1).to({x:1200.85,y:508},0).wait(1).to({x:1200.8,y:506.05},0).wait(1).to({y:504.05},0).wait(1).to({x:1200.75,y:502.1},0).wait(1).to({x:1200.7,y:500.1},0).wait(1).to({y:498.15},0).wait(1).to({x:1200.65,y:496.15},0).wait(1).to({x:1200.6,y:494.2},0).wait(1).to({x:1200.55,y:492.2},0).wait(1).to({y:490.25},0).wait(1).to({x:1200.5,y:488.25},0).wait(1).to({x:1200.45,y:486.3},0).wait(1).to({y:484.3},0).wait(1).to({x:1200.4,y:482.35},0).wait(1).to({x:1200.35,y:480.35},0).wait(1).to({y:478.4},0).wait(1).to({x:1200.3,y:476.4},0).wait(1).to({x:1200.25,y:474.45},0).wait(1).to({x:1200.2,y:472.45},0).wait(1).to({y:470.5},0).wait(1).to({x:1200.15,y:468.5},0).wait(1).to({x:1200.1,y:466.55},0).wait(1).to({y:464.55},0).wait(1).to({x:1200.05,y:462.6},0).wait(1).to({x:1200,y:460.6},0).wait(1).to({y:458.65},0).wait(1).to({y:459.95},0).wait(1).to({y:461.3},0).wait(1).to({y:462.6},0).wait(1).to({y:463.95},0).wait(1).to({y:465.25},0).wait(1).to({y:466.6},0).wait(1).to({y:467.95},0).wait(1).to({y:469.25},0).wait(1).to({y:470.6},0).wait(1).to({y:471.9},0).wait(1).to({y:473.25},0).wait(1).to({y:474.6},0).wait(1).to({y:475.9},0).wait(1).to({y:477.25},0).wait(1).to({y:478.55},0).wait(1).to({y:479.9},0).wait(1).to({y:481.25},0).wait(1).to({y:482.55},0).wait(1).to({y:483.9},0).wait(1).to({y:485.2},0).wait(1).to({y:486.55},0).wait(1).to({y:487.9},0).wait(1).to({y:489.2},0).wait(1).to({y:490.55},0).wait(1).to({y:491.85},0).wait(1).to({y:493.2},0).wait(1).to({y:494.55},0).wait(1).to({y:495.85},0).wait(1).to({y:497.2},0).wait(1).to({y:498.5},0).wait(1).to({y:499.85},0).wait(1).to({y:501.2},0).wait(1).to({y:502.5},0).wait(1).to({y:503.85},0).wait(1).to({y:505.15},0).wait(1).to({y:506.5},0).wait(1).to({y:507.85},0).wait(1).to({y:509.15},0).wait(1).to({y:510.5},0).wait(1).to({y:511.8},0).wait(1).to({y:513.15},0).wait(1).to({y:514.5},0).wait(1).to({y:515.8},0).wait(1).to({y:517.15},0).wait(1).to({y:518.45},0).wait(1).to({y:519.8},0).wait(1).to({y:521.1},0).wait(1).to({y:522.45},0).wait(1).to({y:523.8},0).wait(1).to({y:525.1},0).wait(1).to({y:526.45},0).wait(1).to({y:527.75},0).wait(1).to({y:529.1},0).wait(1).to({y:530.45},0).wait(1).to({y:531.75},0).wait(1).to({y:533.1},0).wait(1).to({y:534.4},0).wait(1).to({y:535.75},0).wait(1).to({y:537.1},0).wait(1).to({y:538.4},0).wait(1).to({y:539.75},0).wait(1).to({y:541.05},0).wait(1).to({y:542.4},0).wait(1).to({y:543.75},0).wait(1).to({y:545.05},0).wait(1).to({y:546.4},0).wait(1).to({y:547.7},0).wait(1).to({y:549.05},0).wait(1).to({y:550.4},0).wait(1).to({y:551.7},0).wait(1).to({y:553.05},0).wait(1).to({y:554.35},0).wait(1).to({y:555.7},0).wait(1).to({y:557.05},0).wait(1).to({y:558.35},0).wait(1).to({y:559.7},0).wait(1).to({y:561},0).wait(1).to({y:562.35},0).wait(1).to({y:563.7},0).wait(1).to({y:565},0).wait(1).to({y:566.35},0).wait(1).to({y:567.65},0).wait(1).to({y:569},0).wait(1).to({y:570.35},0).wait(1).to({y:571.65},0).wait(1).to({y:573},0).wait(1).to({y:574.3},0).wait(1).to({y:575.65},0).wait(1).to({y:577},0).wait(1).to({y:578.3},0).wait(1).to({y:579.65},0).wait(1).to({y:580.95},0).wait(1).to({y:582.3},0).wait(1).to({y:583.65},0).wait(158));

	// bit_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjHNSIAA6jIGPAAIAAajg");
	this.shape_1.setTransform(74,512);

	this.instance_4 = new lib.Symbol4();
	this.instance_4.setTransform(74,512,1,1,0,0,0,20,85);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1}]}).to({state:[{t:this.instance_4}]},182).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_4}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(182).to({_off:false},0).wait(1).to({x:73.95,y:514.75},0).wait(1).to({y:517.5},0).wait(1).to({y:520.25},0).wait(1).to({y:523},0).wait(1).to({y:525.75},0).wait(1).to({y:528.5},0).wait(1).to({y:531.25},0).wait(1).to({y:534},0).wait(1).to({y:536.8},0).wait(1).to({y:539.55},0).wait(1).to({y:542.3},0).wait(1).to({y:545.05},0).wait(1).to({y:547.8},0).wait(1).to({y:550.55},0).wait(1).to({y:553.3},0).wait(1).to({y:556.05},0).wait(1).to({y:558.8},0).wait(1).to({y:561.6},0).wait(1).to({y:564.35},0).wait(1).to({y:567.1},0).wait(1).to({y:569.85},0).wait(1).to({y:572.6},0).wait(1).to({y:575.35},0).wait(1).to({y:578.1},0).wait(1).to({y:580.85},0).wait(1).to({y:583.65},0).wait(201));

	// field
	this.instance_5 = new lib.CachedBmp_2();
	this.instance_5.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(409));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(640,341.4,640,857.5000000000001);
// library properties:
lib.properties = {
	id: '5C736A15BF94B24586230F77FEE370E4',
	width: 1280,
	height: 1024,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/CachedBmp_2.png?1787998746810", id:"CachedBmp_2"},
		{src:"images/goal_atlas_1.png?1787998746749", id:"goal_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['5C736A15BF94B24586230F77FEE370E4'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;