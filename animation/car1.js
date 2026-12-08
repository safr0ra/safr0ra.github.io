(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"car1_atlas_1", frames: [[0,679,933,133],[0,814,818,124],[0,0,1005,291],[0,293,743,384],[820,814,111,111]]}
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



(lib.CachedBmp_2 = function() {
	this.initialize(ss["car1_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["car1_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Backgroundcopy2 = function() {
	this.initialize(ss["car1_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.car = function() {
	this.initialize(img.car);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2209,689);


(lib.logo = function() {
	this.initialize(ss["car1_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Wheelpngcopy = function() {
	this.initialize(ss["car1_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();
// helper functions:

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
	this.instance = new lib.CachedBmp_2();
	this.instance.setTransform(-1.5,-1.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(-1.5,-1.5,466.5,66.5), null);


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
	this.instance = new lib.CachedBmp_1();
	this.instance.setTransform(-1,-4.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(-1,-4.2,409,62), null);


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
	this.instance = new lib.logo();
	this.instance.setTransform(0,0,0.3448,0.3448);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,256.2,132.4), null);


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
	this.instance = new lib.Wheelpngcopy();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,111,111), null);


(lib.wheel2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol1();
	this.instance.setTransform(0,0,1,1,0,0,0,55.5,55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:7.6383,y:0.05},0).wait(1).to({rotation:15.2766,x:0.05,y:0},0).wait(1).to({rotation:22.9149,x:0},0).wait(1).to({rotation:30.5532,x:0.05},0).wait(1).to({rotation:38.1915,x:0},0).wait(1).to({rotation:45.8298,x:-0.05},0).wait(1).to({rotation:53.4681,x:0,y:0.05},0).wait(1).to({rotation:61.1064,x:-0.05,y:0},0).wait(1).to({rotation:68.7447,x:0},0).wait(1).to({rotation:76.383,x:-0.05},0).wait(1).to({rotation:84.0213,x:0,y:0.05},0).wait(1).to({rotation:91.6596,x:-0.05},0).wait(1).to({rotation:99.2979,x:0,y:0},0).wait(1).to({rotation:106.9362,y:0.05},0).wait(1).to({rotation:114.5745,y:0},0).wait(1).to({rotation:122.2128,x:-0.05},0).wait(1).to({rotation:129.8511,x:0,y:0.05},0).wait(1).to({rotation:137.4894,y:0},0).wait(1).to({rotation:145.1277,x:-0.05},0).wait(1).to({rotation:152.766,y:-0.05},0).wait(1).to({rotation:160.4043},0).wait(1).to({rotation:168.0426},0).wait(1).to({rotation:175.6809,y:0},0).wait(1).to({rotation:183.3191},0).wait(1).to({rotation:190.9574,y:-0.05},0).wait(1).to({rotation:198.5957,x:0,y:0},0).wait(1).to({rotation:206.234,y:-0.05},0).wait(1).to({rotation:213.8723,x:-0.05},0).wait(1).to({rotation:221.5106,x:0},0).wait(1).to({rotation:229.1489,x:0.05},0).wait(1).to({rotation:236.7872},0).wait(1).to({rotation:244.4255,x:0,y:0},0).wait(1).to({rotation:252.0638,y:-0.05},0).wait(1).to({rotation:259.7021,x:0.05,y:0},0).wait(1).to({rotation:267.3404},0).wait(1).to({rotation:274.9787,x:0,y:-0.05},0).wait(1).to({rotation:282.617},0).wait(1).to({rotation:290.2553,y:0},0).wait(1).to({rotation:297.8936,y:-0.05},0).wait(1).to({rotation:305.5319,y:0},0).wait(1).to({rotation:313.1702,x:0.05,y:-0.05},0).wait(1).to({rotation:320.8085,x:0,y:0.05},0).wait(1).to({rotation:328.4468,x:0.05,y:0},0).wait(1).to({rotation:336.0851,y:0.05},0).wait(1).to({rotation:343.7234},0).wait(1).to({rotation:351.3617,x:0,y:0},0).wait(1).to({rotation:359,y:0.05},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-78.5,-78.4,157,156.9);


(lib.car_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// wheel2
	this.instance = new lib.wheel2();
	this.instance.setTransform(-749.25,132.2,3.58,3.58,0,0,0,-0.2,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// wheel1
	this.instance_1 = new lib.wheel2();
	this.instance_1.setTransform(673.4,145.05,3.2225,3.2225);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// car
	this.instance_2 = new lib.car();
	this.instance_2.setTransform(-1104.5,-344.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.car_1, new cjs.Rectangle(-1104.5,-344.5,2209,689), null);


// stage content:
(lib.car1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// phone
	this.instance = new lib.Symbol3();
	this.instance.setTransform(-218.7,244.55,1,1,0,0,0,203.9,27);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:203.5,regY:26.8,x:-219.05,y:244.35},0).wait(46).to({x:-211.35},0).wait(1).to({x:-203.65},0).wait(1).to({x:-195.9},0).wait(1).to({x:-188.2},0).wait(1).to({x:-180.5},0).wait(1).to({x:-172.75},0).wait(1).to({x:-165.05},0).wait(1).to({x:-157.35},0).wait(1).to({x:-149.6},0).wait(1).to({x:-141.9},0).wait(1).to({x:-134.2},0).wait(1).to({x:-126.45},0).wait(1).to({x:-118.75},0).wait(1).to({x:-111.05},0).wait(1).to({x:-103.35},0).wait(1).to({x:-95.6},0).wait(1).to({x:-87.9},0).wait(1).to({x:-80.2},0).wait(1).to({x:-72.45},0).wait(1).to({x:-64.75},0).wait(1).to({x:-57.05},0).wait(1).to({x:-49.3},0).wait(1).to({x:-41.6},0).wait(1).to({x:-33.9},0).wait(1).to({x:-26.15},0).wait(1).to({x:-18.45},0).wait(1).to({x:-10.75},0).wait(1).to({x:-3},0).wait(1).to({x:4.7},0).wait(1).to({x:12.4},0).wait(1).to({x:20.15},0).wait(1).to({x:27.85},0).wait(1).to({x:35.55},0).wait(1).to({x:43.3},0).wait(1).to({x:51},0).wait(1).to({x:58.7},0).wait(1).to({x:66.45},0).wait(1).to({x:74.15},0).wait(1).to({x:81.85},0).wait(1).to({x:89.6},0).wait(1).to({x:97.3},0).wait(1).to({x:105},0).wait(1).to({x:112.75},0).wait(1).to({x:120.45},0).wait(1).to({x:128.15},0).wait(1).to({x:135.9},0).wait(1).to({x:143.6},0).wait(1).to({x:151.3},0).wait(1).to({x:159.05},0).wait(1).to({x:166.75},0).wait(1).to({x:174.45},0).wait(1).to({x:182.2},0).wait(1).to({x:189.9},0).wait(1).to({x:197.6},0).wait(1).to({x:205.3},0).wait(1).to({x:213},0).wait(1).to({x:220.7},0).wait(1).to({x:228.45},0).wait(64));

	// adress
	this.instance_1 = new lib.Symbol4();
	this.instance_1.setTransform(1254.1,49.05,1,1,0,0,0,231.7,32.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:231.8,regY:31.8,x:1254.2,y:48.15},0).wait(81).to({x:1232.3,y:48.1},0).wait(1).to({x:1210.45,y:48.05},0).wait(1).to({x:1188.55,y:48},0).wait(1).to({x:1166.7,y:47.95},0).wait(1).to({x:1144.85,y:47.9},0).wait(1).to({x:1122.95,y:47.85},0).wait(1).to({x:1101.1,y:47.8},0).wait(1).to({x:1079.25},0).wait(1).to({x:1057.35,y:47.75},0).wait(1).to({x:1035.5,y:47.7},0).wait(1).to({x:1013.65,y:47.65},0).wait(1).to({x:991.75,y:47.6},0).wait(1).to({x:969.9,y:47.55},0).wait(1).to({x:948.05,y:47.5},0).wait(1).to({x:926.15,y:47.45},0).wait(1).to({x:904.3},0).wait(1).to({x:882.45,y:47.4},0).wait(1).to({x:860.55,y:47.35},0).wait(1).to({x:838.7,y:47.3},0).wait(1).to({x:816.85,y:47.25},0).wait(1).to({x:794.95,y:47.2},0).wait(1).to({x:773.1,y:47.15},0).wait(1).to({x:751.25},0).wait(64));

	// car
	this.instance_2 = new lib.car_1();
	this.instance_2.setTransform(-275.25,136.6,0.235,0.235);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(47).to({x:-272.2},0).wait(1).to({regY:34.2,x:-256,y:144.65},0).wait(1).to({x:-239.8},0).wait(1).to({x:-223.6},0).wait(1).to({x:-207.4},0).wait(1).to({x:-191.2},0).wait(1).to({x:-175},0).wait(1).to({x:-158.85},0).wait(1).to({x:-142.65},0).wait(1).to({x:-126.45},0).wait(1).to({x:-110.25},0).wait(1).to({x:-94.05},0).wait(1).to({x:-77.85},0).wait(1).to({x:-61.7},0).wait(1).to({x:-45.5},0).wait(1).to({x:-29.3},0).wait(1).to({x:-13.1},0).wait(1).to({x:3.05},0).wait(1).to({x:19.25},0).wait(1).to({x:35.45},0).wait(1).to({x:51.6},0).wait(1).to({x:67.8},0).wait(1).to({x:84},0).wait(1).to({x:100.2},0).wait(1).to({x:116.4},0).wait(1).to({x:132.6},0).wait(1).to({x:148.75},0).wait(1).to({x:164.95},0).wait(1).to({x:181.15},0).wait(1).to({x:197.35},0).wait(1).to({x:213.55},0).wait(1).to({x:229.75},0).wait(1).to({x:245.95},0).wait(1).to({x:262.1},0).wait(1).to({x:278.3},0).wait(1).to({x:294.5},0).wait(1).to({x:310.7},0).wait(1).to({x:326.9},0).wait(1).to({x:343.1},0).wait(1).to({x:359.25},0).wait(1).to({x:375.45},0).wait(1).to({x:391.65},0).wait(1).to({x:407.85},0).wait(1).to({x:424.05},0).wait(1).to({x:440.25},0).wait(1).to({x:456.4},0).wait(1).to({x:472.6},0).wait(1).to({x:488.8},0).wait(1).to({x:505},0).wait(1).to({x:521.2},0).wait(1).to({x:537.4},0).wait(1).to({x:553.6},0).wait(1).to({x:569.75},0).wait(1).to({x:585.95},0).wait(1).to({x:602.15},0).wait(1).to({x:618.35},0).wait(1).to({x:634.55},0).wait(1).to({x:650.75},0).wait(1).to({x:666.9},0).wait(1).to({x:683.1},0).wait(1).to({x:699.3},0).wait(1).to({x:715.5},0).wait(1).to({x:731.7},0).wait(1).to({x:747.9},0).wait(1).to({x:764.1},0).wait(1).to({x:780.25},0).wait(1).to({x:796.45},0).wait(1).to({x:812.65},0).wait(1).to({x:828.85},0).wait(1).to({x:845.05},0).wait(1).to({x:861.25},0).wait(1).to({x:877.4},0).wait(1).to({x:893.6},0).wait(1).to({x:909.8},0).wait(1).to({x:926},0).wait(1).to({x:942.2},0).wait(1).to({x:958.4},0).wait(1).to({x:974.55},0).wait(1).to({x:990.75},0).wait(1).to({x:1006.95},0).wait(1).to({x:1023.15},0).wait(1).to({x:1039.35},0).wait(1).to({x:1055.55},0).wait(1).to({x:1071.75},0).wait(1).to({x:1087.9},0).wait(1).to({x:1104.1},0).wait(1).to({x:1120.3},0).wait(1).to({x:1136.5},0).wait(1).to({x:1152.7},0).wait(1).to({x:1168.9},0).wait(1).to({x:1185.05},0).wait(1).to({x:1201.25},0).wait(1).to({x:1217.45},0).wait(1).to({x:1233.65},0).wait(1).to({x:1249.85},0).wait(1).to({x:1266.05},0).wait(1).to({x:1282.25},0).wait(24).to({regY:0,x:446.15,y:136.6},0).wait(1));

	// logo
	this.instance_3 = new lib.Symbol2();
	this.instance_3.setTransform(148.1,-76.75,0.7659,0.7659,0,0,0,128.1,66);

	this.instance_4 = new lib.logo();
	this.instance_4.setTransform(345,-204,0.456,0.456);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regY:66.2,x:148.05,y:-70.35},0).wait(1).to({y:-64.15},0).wait(1).to({y:-57.95},0).wait(1).to({y:-51.75},0).wait(1).to({y:-45.55},0).wait(1).to({y:-39.35},0).wait(1).to({y:-33.15},0).wait(1).to({y:-26.95},0).wait(1).to({y:-20.75},0).wait(1).to({y:-14.55},0).wait(1).to({y:-8.35},0).wait(1).to({y:-2.1},0).wait(1).to({y:4.1},0).wait(1).to({y:10.3},0).wait(1).to({y:16.5},0).wait(1).to({y:22.7},0).wait(1).to({y:28.9},0).wait(1).to({y:35.1},0).wait(1).to({y:41.3},0).wait(1).to({y:47.5},0).wait(1).to({y:53.65},0).wait(1).to({y:59.85},0).wait(1).to({y:66.05},0).wait(143).to({_off:true},1).wait(1));

	// Background_copy_2
	this.instance_5 = new lib.Backgroundcopy2();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(168));

	// stageBackground
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EhQEgYSMCgJAAAMAAAAwlMigJAAAg");
	this.shape.setTransform(502.5,145.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("EhQEAYTMAAAgwlMCgJAAAMAAAAwlg");
	this.shape_1.setTransform(502.5,145.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(168));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-32.3,-58.5,1574,360.5);
// library properties:
lib.properties = {
	id: '9559FB586D183741901780F3D791D6D0',
	width: 1005,
	height: 291,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/car.png?1788094953967", id:"car"},
		{src:"images/car1_atlas_1.png?1788094953926", id:"car1_atlas_1"}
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
an.compositions['9559FB586D183741901780F3D791D6D0'] = {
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