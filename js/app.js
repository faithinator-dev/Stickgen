const $=id=>document.getElementById(id);
const ACT=['idle','talking','walking','pointing','thinking','surprised','happy','sad','angry','waving','sitting','running','fall'];
const EXP=['neutral','happy','sad','angry','surprised','thinking'];
const BG=['white','black','office','street','home','school','nature','train','air','sea','underwater','battlefield','farm','crowd'];
const BASIC=BG.join(', ');
const PLACES=['city_street','market','classroom','office_floor','park','village','bus_stop','hospital','church','mosque','stadium','restaurant','airport','train_station','harbour','beach','school_yard','estate','mall'];
const TIMES={morning:0xfde2b3,noon:0xbde0fe,sunset:0xf4a261,night:0x101a3a,rainy:0x7d8ca3,harmattan:0xd8c4a0,festival:0xc7b8ff,modern:0xcdefff,oldtown:0xe9d8a6,coastal:0x90e0ef};
for(const p of PLACES)for(const t in TIMES)BG.push(p+'-'+t);

/* 150 PROPS: name|emoji|parts. Part = shape, colour, x,y,sizes. Edit or add lines. */
const PROPS={};
for(const row of `phone|📱|bK0,5,5,9,1 bL0,5,4,7,1.2
laptop|💻|bS0,0,9,1,6 bK0,4,9,7,.5,-3 bL0,4,8,6,.6,-3
book|📕|bR0,5,7,9,2 bW.3,5,6.6,8.4,1.6
money|💵|bG0,3,9,5,1 fW0,3,1.5,1.2
bag|👜|bN0,3,8,6,3 tN0,6,2.5,.4
key|🔑|tY0,8,2,.6 bY0,3,1,7,1 bY1,1,2,1,1
umbrella|☂️|nR0,9,6,3 cK0,4,.3,8
chair|🪑|bN0,4,5,1,5 bN0,7,5,5,1,-2 cN-2,2,.4,4,2 cN2,2,.4,4,2 cN-2,2,.4,4,-2 cN2,2,.4,4,-2
table|🍽️|bN0,7,12,1,7 cN-5,3.5,.5,7,2 cN5,3.5,.5,7,2 cN-5,3.5,.5,7,-2 cN5,3.5,.5,7,-2
bed|🛏️|bN0,2,14,2,8 bW0,4,13,2,7.5 bL-5,5.5,3,1,6 bN-7,5,1,8,8
lamp|🪔|cK0,.3,2,.6 cK0,4,.3,8 nY0,9,3,3
clock|🕒|fK0,5,5,1 fW0,5,4.3,1.3 bK0,6.5,.5,3,1.8 bK1,5,2,.5,1.8
cup|☕|cW0,3,3,6 tW3.3,3,1.8,.5
bottle|🍾|cD0,4,2,8 cD0,9,.8,3 cY0,11,1,1
glasses|👓|tK-3,3,2,.4 tK3,3,2,.4 bK0,3.5,2,.4,.4
rice_plate|🍛|cW0,.5,6,1 sO0,1,3 sR2,2,1
chicken|🍗|sO0,6,3.5 cW0,2,.6,4 sW0,0,1
bread|🍞|hT0,3,3,9 sT-4.5,3,3 sT4.5,3,3
egg|🥚|sW0,4,3 sW0,5.5,2.4
apple|🍎|sR0,4,4 cN0,8.5,.4,2 sG1.5,8.5,1
banana|🍌|hY0,3,1.2,7 sY-3.8,4,1.1 sY3.8,4,1.1 cN4.5,5,.3,2
pizza|🍕|cO0,.5,6,1 cY0,1.1,5,.5 sR-2,1.5,1 sR2,1.5,1 sR0,1.5,1,2
burger|🍔|cT0,1,4,2 cN0,3,4.3,1.5 cG0,4,4.5,.5 sT0,4.5,3.8
cake|🎂|cP0,2,5,4 cW0,4.5,5.2,1 cR0,6,.3,2 sY0,7.5,.6
suya|🍢|hT0,5,.3,12 sN-3,5,1.3 sN0,5,1.3 sR3,5,1.2
garri_bowl|🥣|cB0,2,4.5,4 sT0,3.5,3.8
soft_drink|🥤|cR0,4,2.5,8 cS0,8.2,2.5,.5 cW.5,10,.3,4
water_bottle|💧|cL0,4,2,8 cL0,9,.8,2 cB0,10.5,1,1
pot|🍲|cS0,3,5,6 cK0,6.5,5.2,1 sK0,8,1 hK0,4.5,.5,13
frying_pan|🍳|cK0,1,5,2 hK8,1.5,.6,8 sY0,2,1.5
school_bag|🎒|bB0,5,7,9,4 bR0,3,5,4,1,2.5 tK0,10,2,.5
pen|🖊️|cB0,6,.7,10 nS0,.5,.7,1.5
pencil|✏️|cY0,6,.8,10 nT0,.5,.8,1.5 sP0,11,.9
notebook|📓|bV0,5,7,9,1 bW0,5,5,2,1.3
whiteboard|⬜|bS0,9,16,10,.5 bW0,9,15,9,.8 cS-6,3,.4,6 cS6,3,.4,6
desk|🗄️|bT0,7,13,1,7 bT-4.5,3.5,3,6,6 cT5,3.5,.5,7
office_chair|💺|bK0,5,6,1.5,6 bK0,9,6,7,1,-3 cS0,3,.6,4 bK0,1,7,.6,1 bK0,1,1,.6,7
computer|🖥️|bK0,7,10,7,1 bL0,7,9,6,1.2 cS0,2.5,.7,3 bS0,1,6,.6,4
printer|🖨️|bS0,3,11,5,7 bW0,7,7,4,.5,-2 bK0,2,8,1,1,3.6
file|📁|bO0,4,9,8,1 bO-2,8.5,4,1.5,1
briefcase|💼|bN0,3.5,10,7,3 tK0,7.5,2,.5 bY0,4,1.5,1,3.3
microphone|🎤|cK0,3,.8,6 sS0,7.5,2
camera|📷|bK0,4,9,6,3 fS0,4,2.3,4 fL0,4,1.5,4.3 bK-2.5,7.5,2,1,2
tripod|📐|cK0,5,.4,10 cK-2,3,.3,7 cK2,3,.3,7 bK0,11,4,2,2
certificate|📜|bT0,5,11,8,.4 bW0,5,10,7,.6 sR3,3,1
car|🚗|bR0,3,14,3,6 bL-1,6,7,3,5.6 fK-4,1.5,1.6,7 fK4,1.5,1.6,7
bus|🚌|bB0,5,18,7,6 bL0,6.5,16,3,6.2 fK-6,1.5,1.6,7 fK6,1.5,1.6,7
danfo_bus|🚐|bY0,5,16,7,6 bK0,4,16.2,1,6.2 bL0,6.8,14,2.5,6.3 fK-5,1.5,1.6,7 fK5,1.5,1.6,7
keke|🛺|bY0,4,9,5,6 bK0,9,10,1,6.5 cK-4,7,.3,3 cK4,7,.3,3 fK-3,1.5,1.5,7 fK4,1.5,1.5,2
okada|🏍️|bR0,4,8,2,2 bK-1,5.5,5,1,2 tK-4,2,2,.6 tK4,2,2,.6 cS3.5,6,.3,5
bicycle|🚲|tK-4,3,3,.3 tK4,3,3,.3 bR0,4,8,.5,.5 cR-1,5,.3,4 cR3,5.5,.3,5 bK-1,7,2,.6,1
truck|🚚|bG-3,6,13,8,6 bR6,4.5,5,5,6 bL7,5.5,3.2,2,6.2 fK-7,1.5,1.7,7 fK-2,1.5,1.7,7 fK6,1.5,1.7,7
airplane|✈️|hW0,5,2,16 sS8,5,2 bS0,5,3,.5,16 bR-7,8,2,5,.5
boat|⛵|bN0,2,13,3,5 cN0,8,.3,10 nW2,9,3,8
train|🚆|bB-6,5,10,6,5 bR5,5,10,6,5 bL-6,6,8,2,5.2 bL5,6,8,2,5.2 fK-9,1.5,1.4,6 fK-3,1.5,1.4,6 fK2,1.5,1.4,6 fK8,1.5,1.4,6
traffic_light|🚦|cE0,4,.5,8 bK0,12,4,10,3 fR0,15,1.2,3.4 fY0,12,1.2,3.4 fG0,9,1.2,3.4
road_sign|🚸|cS0,4,.4,8 fR0,10,3.5,.6 fW0,10,2.5,.8
fuel_pump|⛽|bR0,6,6,12,4 bW0,9,4,3,4.3 tK4,6,2,.4
tyre|🛞|tK0,5,4,1.5 fS0,5,2,1
helmet|⛑️|sR0,4,4 bK0,3,6,2,1,3.8
tree|🌳|cN0,3,1,6 sD0,8,4 sG-2.5,7,2.5 sG2.5,9,2.5
palm_tree|🌴|cN0,6,.8,12 bG0,12,12,.6,2 bD0,12.3,2,.6,12 sN0,11,1.2
flower|🌸|cG0,3,.3,6 sY0,7,1.2 sP-1.8,7,1.2 sP1.8,7,1.2 sP0,8.8,1.2 sP0,5.2,1.2
grass|🌿|nG-3,2,1,4 nD-1,3,1,6 nG1,2.5,1,5 nD3,2,1,4
rock|🪨|sE0,2,4 sS3,1,2.5 sE-3,1,2
mountain|⛰️|nE0,6,9,12 nW0,10.5,2.3,3.1 nD8,4,6,8,-2
river|🏞️|bL0,.3,24,.5,8 bB0,.5,24,.3,3
sun|☀️|
moon|🌙|
cloud|☁️|
rain|🌧️|
lightning|⚡|
rainbow|🌈|
fire|🔥|nR0,4,4,8 nO1,3,2.8,6,2 nY-.5,2,1.8,4,3.5
snow|❄️|
question_mark|❓|
exclamation|❗|
heart|❤️|
broken_heart|💔|
star|⭐|
sweat_drop|💧|
anger_vein|💢|
thought_bubble|💭|
speech_bubble|💬|
music_note|🎵|
money_wings|💸|
crown|👑|
light_bulb|💡|
zzz_sleep|💤|
sparkles|✨|
sofa|🛋️|bR0,3,16,3,7 bR0,7,16,6,2,-3 bR-8,5,2,5,7 bR8,5,2,5,7
tv|📺|bK0,8,15,9,1 bB0,8,14,8,1.2 bN0,2,10,3,4
fridge|🧊|bW0,8,8,16,7 bS0,10,8,.3,7.2 bK2.5,12,.6,3,7.5 bK2.5,7,.6,3,7.5
fan|🌀|cK0,.4,3,.8 cS0,5,.4,9 tS0,11,4,.4 bL0,11,7,1,.3 bL0,11,1,7,.3
ac|🌬️|bW0,9,14,5,3 bE0,7.5,12,.6,3.2
generator|🔌|bY0,4,11,6,6 bK0,7.5,11,1,6 fE-2,4,2,6.3 bK3,4,3,3,6.3
door|🚪|bN0,9,9,18,1 sY3,9,.7,1
window|🪟|bN0,9,12,12,.6 bL0,9,10,10,.8 bN0,9,.6,10,1 bN0,9,10,.6,1
curtain|🎭|hN0,16,.4,16 bV-5,8,5,15,1 bV5,8,5,15,1
rug|🟥|bR0,.2,16,.3,10 bY0,.4,11,.2,6
wardrobe|🚪|bN0,9,12,18,6 bK0,9,.3,17,6.2 sY-1,9,.5,3.2 sY1,9,.5,3.2
mirror|🪞|bT0,9,8,16,.6 bL0,9,6.5,14.5,.8
bucket|🪣|cB0,3,3.5,6 tS0,6,3.5,.3
broom|🧹|cN0,9,.4,13 nT0,2,3,5
gas_cooker|♨️|bW0,4,10,8,6 bK0,8.3,10,.6,6 tE-2.5,9,1.5,.4 tE2.5,9,1.5,.4 sK-2,6,.6,3 sK2,6,.6,3
house|🏠|bT0,4,12,8,8 nR0,11,9.5,6 bN0,2.5,3,5,.4,4
duplex|🏘️|bO0,4,14,8,8 bO0,12,14,8,8 nE0,19,11,6 bL-4,12,3,3,.4,4 bL4,12,3,3,.4,4 bN0,2.5,3,5,.4,4
bungalow|🏡|bY0,3,18,6,8 bN0,7,20,2,10 bL-5,3.5,3,3,.4,4 bL5,3.5,3,3,.4,4 bN0,2.5,3,5,.4,4
shop|🏪|bL0,4,12,8,6 bR0,7,13,1,3,4 bK0,2.5,6,5,.4,3
market_stall|🛒|bN0,3,12,2,5 cN-5.5,5,.3,10 cN5.5,5,.3,10 bR0,10.5,14,1,7 sO-3,5,1 sG0,5,1 sR3,5,1
school_building|🏫|bY0,5,22,10,7 bR0,11,23,2,8 bL-7,6,3,3,.4,3.5 bL7,6,3,3,.4,3.5 bN0,3,4,6,.4,3.5 cS0,15,.2,6 bG1.5,17,3,2,.2
church|⛪|bW0,5,12,10,8 nR0,13,9,6 bN0,3,3,6,.4,4 bY0,18.5,.8,5,.8 bY0,19.5,3,.8,.8
mosque|🕌|bW0,5,14,10,8 sG0,10,5 cW-9,9,1,18 cW9,9,1,18 sG-9,18,1.5 sG9,18,1.5
hospital|🏥|bW0,7,18,14,7 bR0,11,4,1.2,.5,3.5 bR0,11,1.2,4,.5,3.5 bL0,3,5,6,.4,3.5
bank|🏦|bS0,6,18,12,7 nE0,15,12,6 cW-6,5,.8,10,4 cW-2,5,.8,10,4 cW2,5,.8,10,4 cW6,5,.8,10,4
office_building|🏢|bB0,12,12,24,7 bL-3,6,3,3,.4,3.5 bL3,6,3,3,.4,3.5 bL-3,12,3,3,.4,3.5 bL3,12,3,3,.4,3.5 bL-3,18,3,3,.4,3.5 bL3,18,3,3,.4,3.5
hotel|🏨|bP0,11,14,22,7 bY0,23,10,2,1 bL0,8,11,2,.4,3.5 bL0,13,11,2,.4,3.5 bL0,18,11,2,.4,3.5 bN0,2.5,4,5,.4,3.5
restaurant|🍴|bO0,4,16,8,7 bR0,7.5,17,1.5,3,4 bL-4,3.5,5,4,.4,3.5 bL4,3.5,5,4,.4,3.5 fW0,11,2.5,1
police_station|🚓|bL0,6,18,12,7 bB0,13,19,2,8 bW0,10,8,2,.4,3.5 bK0,3,4,6,.4,3.5 sR0,15,1
filling_station|⛽|bR0,12,22,2,9 cW-9,6,.6,12 cW9,6,.6,12 bY-3,3,2.5,6,2 bY3,3,2.5,6,2
street_light|🏮|cE0,7,.4,14 bE1.5,14,4,.5,.5 sY3.5,13.5,1
billboard|🪧|cE-5,3,.5,6 cE5,3,.5,6 bW0,10,16,8,.6 bR0,11.5,12,2,.8 bB0,8.5,10,1.5,.8
fence|🚧|bN0,6,18,.8,.6 bN0,3,18,.8,.6 bT-8,4,1.5,8,1 bT-4,4,1.5,8,1 bT0,4,1.5,8,1 bT4,4,1.5,8,1 bT8,4,1.5,8,1
gate|⛩️|bE-8,6,2,12,2 bE8,6,2,12,2 bK0,9,14,.6,.6 bK0,2,14,.6,.6 bK-4,5.5,.6,9,.6 bK0,5.5,.6,9,.6 bK4,5.5,.6,9,.6
bridge|🌉|bE0,7,24,1.5,6 cS-8,3.5,1,7 cS8,3.5,1,7 bS0,10,24,.5,.5,3
bus_stop|🚏|cE-6,5,.4,10 cE6,5,.4,10 bY0,10.5,15,1,6 bN0,3,11,1,3
dustbin|🗑️|cG0,4,3,8 cD0,8.5,3.4,1
road|🛣️|bE0,.2,28,.3,9 bW-9,.4,4,.2,.6 bW0,.4,4,.2,.6 bW9,.4,4,.2,.6
zebra_crossing|🚶|bE0,.2,18,.3,9 bW-6,.4,2,.2,8 bW-2,.4,2,.2,8 bW2,.4,2,.2,8 bW6,.4,2,.2,8
power_pole|⚡|cN0,9,.6,18 bN0,17,9,.6,.6 bK0,16,14,.15,.15
water_tank|🛢️|cK0,14,5,8 cE-3.5,5,.4,10 cE3.5,5,.4,10
signboard|🪧|cN0,3,.5,6 bG0,8,11,5,.6 bW0,8,8,1,.8
park_bench|🛋️|bN0,4,14,1,4 bN0,7,14,3,.6,-2 cK-6,2,.4,4 cK6,2,.4,4
fountain|⛲|cS0,1,8,2 cL0,2.2,7,.4 cS0,4,1,5 cS0,7,3.5,1 sL0,9,1.5
statue|🗽|bE0,2,6,4,6 cS0,7,1.5,6 sS0,11.5,1.6 cS2,10,.5,5
gun_toy|🔫|bO0,5,8,2.5,1.5 bG-2,2.5,2,3.5,1.5 bY4.5,5,1.5,1.5,1.7
sword|🗡️|bS0,9,1.2,11,.4 bY0,3,5,1,1 cN0,1,.6,3
shield|🛡️|fB0,6,5,1 fY0,6,2,1.4
rope|🪢|tT0,3,3,.8 tT0,3,1.8,.8 bT4,2,4,.8,.8
ladder|🪜|bN-3,9,.8,18,.8 bN3,9,.8,18,.8 bN0,3,6,.6,.6 bN0,7,6,.6,.6 bN0,11,6,.6,.6 bN0,15,6,.6,.6
box|📦|bT0,4,9,8,7 bN0,4,1.5,8.2,7.2
gift_box|🎁|bR0,4,9,8,7 bY0,4,1.5,8.2,7.2 tY-1.5,9,1.5,.5 tY1.5,9,1.5,.5
trophy|🏆|bN0,1,6,2,4 cY0,3.5,.7,3 cY0,7.5,3,5 tY-3.3,8,1.5,.4 tY3.3,8,1.5,.4
football|⚽|sW0,4,4 fK0,4,1.3,8.2
whistle|📯|hS-1,4,1.5,6 sS2,4,2.5 tK5,4,1.2,.3
handcuffs|⛓️|tS-3,3,2.5,.5 tS3,3,2.5,.5 bS0,3,1.5,.5,.5
megaphone|📣|hR0,5,2,6 sW4,5,3.3 cK-1,2,.6,3
torch_light|🔦|cK0,4,1.2,8 cS0,9,2,3 sY0,10.5,1.5
shovel|⛏️|cN0,9,.5,12 bS0,1.5,5,5,.8 tN0,15.5,1.2,.4
axe|🪓|cN0,6,.6,13 bS2,11,4,3.5,1 bE-.8,11,2,2,1.2`.split('\n')){const [n,e,r]=row.split('|');PROPS[n]={e,r}}
for(const row of `dog|🐕|bN0,5,9,4,4 sN5,8,2.5 sK7.3,8,.6 cN-3,1.5,.7,3 cN3,1.5,.7,3 hN-5.5,7,.5,3
cat|🐈|bO0,4,7,3,3 sO4,7,2.3 nO3,9.5,.8,2 nO5,9.5,.8,2 cO-2.5,1.5,.5,3 cO2.5,1.5,.5,3 cO-4,6,.4,5
goat|🐐|bT0,6,9,5,4 sT5.5,9.5,2.3 nN5,12,.6,3 nN6.5,12,.6,3 cT-3,2,.7,4 cT3,2,.7,4
chicken_animal|🐔|sW0,5,3.5 sW2.5,8.5,2 sR2.5,10.8,.8 nY5,8.3,.7,1.5 cY-1,1,.3,3 cY1,1,.3,3
cow|🐄|bW0,8,14,7,6 sK-2,9,2.5,1.8 bW8,11,4,4,4 bP9,10,3,2,3 nT7,14,.6,2 nT9,14,.6,2 cW-5,2.5,1,5 cW5,2.5,1,5
horse|🐎|bN0,10,13,5,4 bN7,14,3,7,3 bN9,17,5,3,3 bK6,15,1,7,1 cN-5,4,.8,8 cN-3,4,.8,8 cN3,4,.8,8 cN5,4,.8,8 hK-8,10,.7,4
lion|🦁|bO0,7,12,5,5 sN6,10,4.5 sO7,10,3,2 cO-4,2.5,1,5 cO4,2.5,1,5 sN-9,9,1.2
elephant|🐘|sE0,10,7 sE8,12,4.5 sE7,12,4,-3 cE11,7,1,9 cE-4,3,1.8,6 cE4,3,1.8,6 nW10,9,.6,3,3
monkey|🐒|sN0,6,3.5 sN0,11,3 sT0,10.5,2,1.8 sN-3,12,1.2 sN3,12,1.2 cN-2,1.5,.8,4 cN2,1.5,.8,4 hN0,7,.7,11
snake|🐍|hG-4,1,1,6 hG2,1,1,6 tG-1,2.5,2,1 sG5.5,3,1.8 bR8,2.8,2,.3,.3
fish|🐟|sB0,5,3.5 nO-5,5,3,3 sW2,6,.8,3 sK2.3,6,.4,3.6
bird|🐦|sB0,5,3 sB2.5,7.5,2 nO5,7.5,.7,2 bL-1,6,3,.5,8
butterfly|🦋|cK0,5,.6,7 fO-3,7,3,.3 fO3,7,3,.3 fY-2.5,3,2,.3 fY2.5,3,2,.3
mosquito|🦟|hK0,5,.8,6 sK4,5.5,1.2 hK6,5,.15,3 sL-1,7,2 cK-1,3,.15,4 cK1,3,.15,4
rat|🐀|sE0,3,3 sE3.5,3,2 sP3,5.5,1 sP5.5,3,.5 hP-6,2,.3,7
agbada|👘|cB0,7,7,15 cY0,13,3,3
native_wear|👕|cV0,6,5.2,14 bY0,10,1,6,.5,5.2
suit|🤵|cK0,7,5,14 bW0,11,2.5,5,.6,4.8 bR0,10,.8,5,.6,5.2
wedding_dress|👰|nW0,-4,11,16 cW0,8,4.8,10
school_uniform|🎒|cW0,9,5,10 cG0,1,5.4,6
police_uniform|👮|cB0,7,5,14 sY2,11,.8,4.8 bK0,2,10.4,1.5,8
doctor_coat|🥼|cW0,5,5.2,17 bL0,11,2,4,.6,5 tK0,11,2,.3,5.4
hijab|🧕|sV0,5.8,5.4,-1.5 cV0,0,5,4
cap|🧢|cR0,9.8,4.5,2.5 bR0,9,5,.6,4,4
gele|👳|cP0,11,5,3 sP-2,13,3 sY2,13,2.5
shoes|👞|bK-3,1,4,2,7 bK3,1,4,2,7
slippers|🩴|bB-3,.5,4,1,8 bB3,.5,4,1,8 tY-3,1.5,1.5,.3 tY3,1.5,1.5,.3
wristwatch|⌚|tN0,5,4,1 fS0,9,2.5,1.5 bK0,9.8,.4,1.8,2
necklace|📿|tY0,11,3.5,.4,3.5 sR0,7.5,.9,4
handbag|👛|bP0,3,9,6,3 tP0,6.5,3,.4
blender|🥤|bK0,2,6,4,6 cL0,7.5,3,7 cK0,11.5,3.2,1
microwave|📻|bS0,5,14,8,8 bK-2,5,8,6,8.3 sK5,6,.8,4
kettle|🫖|cS0,4,4,7 sK0,8,1 hS4.5,5,.6,4 tK-4.5,4.5,2.5,.6
toaster|🍞|bS0,4,11,7,5 bT-2.5,8,4,3,1 bT2.5,8,4,3,1
plate|🍽️|cW0,.5,7,1 cS0,1.1,4.5,.3
spoon|🥄|bS0,4,1,9,.5 sS0,10,2
fork|🍴|bS0,4,1,9,.5 bS0,9,4,.6,.5 bS-1.7,11,.6,4,.5 bS0,11,.6,4,.5 bS1.7,11,.6,4,.5
knife_kitchen|🔪|bK0,2,1.5,5,1 bS.4,8.5,2,8,.4
chopping_board|🪵|bT0,.5,14,1,9 sG2,1.8,1
freezer|🧊|bW0,5,16,10,8 bS0,10.3,16.4,.6,8.4 bK0,9,3,.6,8.5
sink|🚰|bW0,5,10,10,7 bS0,10.3,9,.6,6 cS0,13,.5,5 hS1.5,15.5,.5,3
cabinet|🗄️|bN0,7,12,14,6 bK0,7,.3,13,6.2 sY-1,8,.5,3.2 sY1,8,.5,3.2
stove|♨️|bS0,5,11,10,8 bK0,4,8,5,8.3 cK-3,10.4,2,.6 cK3,10.4,2,.6
mortar|🥣|cN0,4,4,8 cT0,11,.9,12 sT0,17,1.3
cooler|🧊|bB0,4,12,8,8 bW0,9,12.4,2,8.4
shower|🚿|cS0,8,.4,16 hS2,16,.4,4 cS4,15,2,1 bL3,11,.2,5,.2 bL5,10,.2,5,.2
bathtub|🛁|bW0,3.5,18,5,8 bL0,6.2,16,.4,6 sS-7,.8,1 sS7,.8,1
toilet|🚽|cW0,3,3,6 tW0,6.5,3,.8 bW0,9,7,7,2,-4
toothbrush|🪥|bB0,5,1,11,.6 bW0,11,1.6,3,1.5
soap|🧼|bP0,2,8,4,5 sW3,5,1.2 sW5,6,.8
towel|🧖|bL0,6,8,12,.6 bW0,3,8.2,1,.8 bW0,9,8.2,1,.8
pillow|🛏️|sW-3,3,3 sW0,3,3.2 sW3,3,3
blanket|🛌|bV0,1,16,2,11 bP0,2.1,16,.4,3
mattress|🛏️|bL0,2,18,4,10 bW0,2,18.2,1,10.2
alarm_clock|⏰|fR0,5,4,3 fW0,5,3.2,3.4 sS-3,9.5,1.4 sS3,9.5,1.4 bK0,6,.4,2.5,3.8
dressing_table|🪞|bN0,6,12,1,6 cN-5,3,.5,6 cN5,3,.5,6 fL0,13,4.5,.5,-2
hanger|🧥|bN0,4,14,.8,.8 hN-3,6,.4,7 hN3,6,.4,7 tS0,9,1.5,.3
laundry_basket|🧺|cT0,4,5,8 sB-2,8,2.5 sR2,8.5,2
iron|👔|bS0,1,10,2,5 bB0,3.5,8,3,4 tK0,6,2.5,.6
washing_machine|🧺|bW0,7,12,14,9 tS0,6,3.8,.8,4.8 fL0,6,3.2,4.8 bK0,12.5,10,1.5,9.2
tablet|📱|bK0,6,9,12,.7 bL0,6,8,10.5,.9
earphones|🎧|sW-5,5,1.2 sW5,5,1.2 cW-5,0,.3,9 cW5,0,.3,9
headphones|🎧|tK0,7,5.4,.7 sR-5.3,5.5,2 sR5.3,5.5,2
speaker|🔊|bK0,7,8,14,6 fS0,4,3,6.3 fS0,11,1.8,6.3
powerbank|🔋|bK0,5,6,10,2 sG0,8,.6,1.2
charger|🔌|bW0,3,5,5,4 cS-1,6.5,.4,2 cS1,6.5,.4,2 cK0,-1,.3,4
wifi_router|📶|bK0,1.5,12,3,7 cK-5,6,.4,7 cK5,6,.4,7 sG-2,1.5,.5,3.6
drone|🛸|bK0,5,5,2,5 hE0,5,.4,14 cS-7,6,.4,2 cS7,6,.4,2 hL-7,7,.3,6 hL7,7,.3,6
game_controller|🎮|bK0,5,11,5,3 sK-5,3.5,2.5 sK5,3.5,2.5 sR3,5.5,.8,1.8 sB-3,5.5,.8,1.8
smartwatch|⌚|tK0,5,4,1 bK0,9,5,5,2 bL0,9,4,4,2.3
usb_drive|💾|bR0,4,4,8,2 bS0,9.5,3,3,1.4
memory_card|💾|bK0,5,7,10,.8 bY0,8,5,2,1
ring_light|💡|tW0,14,4,1 cK0,5,.4,10 bK0,.3,6,.6,4
projector|📽️|bW0,4,12,6,9 fK-2,4,2.3,4.7 fL-2,4,1.4,5
cctv_camera|📹|bE-4,8,1,6,3 hW0,7,2.2,8 fK3,7,1.5,2.3
pos_machine|📟|bK0,6,7,12,3 bL0,9,5,3.5,3.3 bE0,4,5,4,3.3 bW0,13,4,3,.3
atm|🏧|bB0,9,11,18,6 bL0,13,8,5,6.3 bS0,8,8,2,7 bK0,5,5,.6,6.3
credit_card|💳|bB0,5,14,9,.5 bK0,7,14,2,.7 bY-4,4,3,2,.9
cash_bundle|💵|bG0,2,11,4,6 bW0,2,3,4.2,6.2
coin|🪙|fY0,5,5,1.2 fO0,5,3,1.5
piggy_bank|🐖|sP0,6,5 sP5,7,2 cP-2.5,1,1,2 cP2.5,1,1,2 bK0,11,3,.6,1
safe_box|🔒|bE0,6,12,12,9 fS0,6,3,4.8 bK0,6,4,.6,9.8
calculator|🧮|bK0,6,8,12,1.5 bL0,10,6,2.5,1.8 bW-2,6,1.5,1.5,1.8 bW2,6,1.5,1.5,1.8 bO-2,3,1.5,1.5,1.8 bO2,3,1.5,1.5,1.8
invoice|🧾|bW0,7,9,13,.3 bE0,11,6,.6,.5 bE0,8,7,.4,.5 bE0,6,7,.4,.5
shopping_cart|🛒|bS0,8,12,6,7 cS-7,12,.3,5 fK-4,2,1.5,1 fK4,2,1.5,1 cS-4,4,.3,3 cS4,4,.3,3
price_tag|🏷️|bY0,5,10,6,.6 nY-7,5,1,4 sK-3,5,.7,.5
weighing_scale|⚖️|bS0,1.5,12,3,9 bK0,1.5,5,1.5,9.3 cS0,4,.6,2 cW0,5.3,5,.6
barcode_scanner|🔫|bK0,8,9,3,3 bE-1,4,3,6,3 bR4.6,8,.4,2,2.5
receipt|🧾|bW0,7,5,14,.2 bE0,11,3,.5,.4 bE0,9,4,.3,.4 bE0,7,4,.3,.4
gold_bar|🥇|bY0,2,12,4,6 bO0,4.3,9,.6,4
stethoscope|🩺|tK0,9,4,.5 cK0,3,.5,4 fS0,1,2,1.2
syringe|💉|cL0,6,1.5,8 cB0,11,.5,3 bS0,12.8,4,.6,1 cS0,.5,.2,3
medicine_bottle|💊|cO0,4,3,8 cW0,9,2.3,2 bW0,4,4,3,6.3
bandage|🩹|bT0,5,14,5,.6 bW0,5,5,4,.9
wheelchair|🦽|tK-3,4,4,.6 fK5,1.5,1.5,1 bB0,6,8,1,6 bB-4,9.5,1,7,6 cS5,4,.3,4
hospital_bed|🛏️|bS0,5,18,1,8 bW0,6.5,17,2,7.5 bL-6,8,4,1,6 cS-9,5,.4,10 cS9,3.5,.4,7
thermometer|🌡️|cW0,7,1,12 sR0,1,1.8 cR0,4,.5,6,.8
face_mask|😷|bL0,3.8,5,3,.6,5
first_aid_box|🧰|bW0,4,11,8,5 bR0,4,6,2,5.3 bR0,4,2,6,5.3 tK0,8.5,2,.4
ambulance|🚑|bW0,6,16,8,6 bR0,6,16.2,1.5,6.2 bL5,8,4,3,6.3 bB0,10.8,3,1.5,3 fK-5,1.5,1.7,7 fK5,1.5,1.7,7
drip_stand|💧|cS0,9,.3,18 hS0,18,.3,6 bL2.5,15,3,4,1.5 cS0,.3,3,.6
xray|🩻|bK0,7,11,13,.4 cW0,7,.6,9,.5 hW0,10,.3,7,.5 hW0,8,.3,7,.5 hW0,6,.3,6,.5
crutches|🩼|cS-3,7,.4,14 cS3,7,.4,14 bK-3,14.3,4,1,1.5 bK3,14.3,4,1,1.5
sanitizer|🧴|cL0,4,3,8 cW0,9,1,2 bW1.5,10.5,3,.8,1
blood_bag|🩸|bR0,6,7,9,2 bW0,6,4,3,2.3 cR0,0,.3,4
basketball|🏀|sO0,5,5 tK0,5,5,.15 bK0,5,.2,10,10.1
tennis_racket|🎾|tR0,11,4,.6 bW0,11,7,.15,.2 bW0,11,.15,7,.2 cK0,3.5,.7,7
boxing_gloves|🥊|sR-3.5,6,3 sR3.5,6,3 bW-3.5,2,3,3,3 bW3.5,2,3,3,3
dumbbell|🏋️|hS0,3,.8,10 hK-5,3,3,2 hK5,3,3,2
skipping_rope|🪢|tP0,6,5,.3 cB-5,3,.7,5 cB5,3,.7,5
chess_board|♟️|bW0,.5,12,1,12 bK-3,1.1,3,.3,3 bK3,1.1,3,.3,3 cK-2,2.5,.8,3 cW2,2.5,.8,3
ludo_board|🎲|bW0,.5,12,1,12 bR-3.5,1.1,4,.3,4,-3.5 bG3.5,1.1,4,.3,4,-3.5 bY-3.5,1.1,4,.3,4,3.5 bB3.5,1.1,4,.3,4,3.5
playing_cards|🃏|bW-2,5,6,9,.3 bW2,5.5,6,9,.3,.5 sR2,5.5,1.2,.8
dice|🎲|bW0,4,8,8,8 sK0,4,1,4 sK-2,6,.8,4 sK2,2,.8,4
skateboard|🛹|bV0,3,16,.8,5 fK-5,1.3,1.3,5 fK5,1.3,1.3,5
goal_post|🥅|cW-10,6,.5,12 cW10,6,.5,12 hW0,12,.5,20 bS0,6,20,12,.1,-4
medal|🏅|bR-1,11,1,6,.4,4 bB1,11,1,6,.4,4 fY0,7,2,.8,4.5
jersey|👕|cR0,8,5,12 bW0,9,3,5,.6,5 bR-5.5,11,3,3,4 bR5.5,11,3,3,4
ping_pong|🏓|fR0,9,4,1 cT0,3,.8,6 sW6,7,1.2
snooker_table|🎱|bN0,7,20,2,11 bG0,8.2,18,.6,9 cN-8,3,1,6 cN8,3,1,6 sR2,9.2,.7 sW-4,9.2,.7 sK4,9.2,.7,2
airport|🛫|bS0,4,24,8,8 bL0,4,22,4,8.4 cW9,12,1.5,16 cL9,21,3,3
stadium|🏟️|cS0,4,12,8 tW0,8,11,.8 cE-13,9,.4,18 cE13,9,.4,18 bW-13,18,4,2,1 bW13,18,4,2,1
cinema|🎬|bV0,7,18,14,8 bR0,11,14,4,.6,4 bY0,8.5,14,.6,.6,4.2 bK0,3,7,6,.4,4
library|📚|bT0,6,18,12,8 nN0,14,12,4 cW-6,5,.7,10,4.5 cW6,5,.7,10,4.5 bN0,3,4,6,.4,4
university|🎓|bO0,6,24,12,8 bW0,13,25,2,9 bO0,18,6,8,6 nG0,24,5,4 bN0,3,4,6,.4,4
prison|⛓️|bE0,7,22,14,8 bK-6,8,4,4,.4,4 bK6,8,4,4,.4,4 cS-6,8,.2,4,4.4 cS6,8,.2,4,4.4 bK0,3,5,6,.4,4
court_house|⚖️|bW0,6,18,12,7 nS0,15,12,6 cS-6,5,.8,10,4 cS-2,5,.8,10,4 cS2,5,.8,10,4 cS6,5,.8,10,4 bS0,.5,22,1,11
fire_station|🚒|bR0,7,20,14,8 bS-4,5,6,9,.4,4 bS4,5,6,9,.4,4 bW0,12,12,2,.4,4
bakery|🥖|bT0,5,14,10,7 bO0,9,15,1.5,3,3.5 bL-3,4.5,6,5,.4,3.5 hT0,12,1.5,7,3.5
pharmacy|💊|bW0,6,14,12,7 bG0,10,1.5,4,.5,3.5 bG0,10,4,1.5,.5,3.5 bL0,3.5,8,7,.4,3.5
barber_shop|💈|bL0,5,14,10,7 bK-2,3.5,5,7,.4,3.5 cW5,5,.8,8,4 sR5,7,1,4 sB5,4,1,4
salon|💇|bP0,5,14,10,7 bW0,9,10,2,.4,3.5 bL-3,4,5,5,.4,3.5 bV3,3.5,4,7,.4,3.5
mechanic_workshop|🔧|bE0,6,18,12,8 bK0,4.5,12,9,.4,4 bY0,10.5,14,1.5,.4,4 fK8,2.5,2.5,6
warehouse|🏭|bS0,5,24,10,10 bE0,11,25,2,11 bK0,4,8,8,.4,5
farm_house|🛖|bR0,5,14,10,8 nN0,13.5,11,7 bW0,3.5,5,7,.4,4 cT10,2,2,4
tornado|🌪️|cE0,2,1,4 cS0,6,2.5,4 cE0,10,4,4 cS0,14,6,4
volcano|🌋|nN0,6,10,12 cR0,12.2,2.2,1 sO0,14,2 sE1,17,2.5 sE-1,20,3
waterfall|🏞️|bE0,9,16,18,4 bL0,9,6,18,.6,2.3 cB0,.5,7,1,3 sW-2,1.5,1.5,4 sW2,1.5,1.8,4
beach_umbrella|⛱️|cW0,7,.4,14 nR0,14,9,4 sY0,16,.8
tent|⛺|nG0,6,9,12 nK0,3,3,6,6
campfire|🔥|hN0,1,1,10 hN0,1.5,1,8,1.5 nR0,5,3,7 nY0,4,1.8,5,1.5
christmas_tree|🎄|cN0,2,1.2,4 nG0,7,6,7 nG0,11,4.8,6 nG0,15,3.4,5 sY0,18.5,1 sR-2,8,.8,4.5 sB2,11,.8,3.5
santa_hat|🎅|cW0,9.6,5,1.5 nR.8,13,4.5,6 sW1,16.5,1.3
birthday_balloon|🎈|sR-3,13,3 sB3,14,3 sY0,17,3 cS-1.5,6,.1,10 cS1.5,6,.1,11
fireworks|🎆|
confetti|🎊|
wedding_ring|💍|tY0,4,4,.8 sL0,9,1.3
coffin|⚰️|bN0,3,18,5,7 bN0,6,16,1,6 bY0,6.6,1,.3,4 bY2,6.6,.3,.3,1
grave|🪦|bE0,5,8,9,2 fE0,9.5,4,2 bN0,.8,9,1.6,10,5
angel_wings|🪽|sW-7,11,3.5,-4 sW7,11,3.5,-4 sW-10,13,2.5,-4 sW10,13,2.5,-4 sW-6,7,2.5,-4 sW6,7,2.5,-4`.split('\n')){const [n,e,r]=row.split('|');PROPS[n]={e,r}}
const PROP=['none',...Object.keys(PROPS)];
const CAM=['static','zoom_in','zoom_out','shake'];
const CHARS=['stickman','human_man','human_woman','boy','robot','goat'];

/* PROMPT */
function makePrompt(){
  const v=id=>$(id).value.trim();
  if(!v('idea')){alert('Please type your video idea first.');$('idea').focus();return ''}
  $('shape').value=v('format');resize();
  return $('out').value=`You are a scene writer for StickGen Studio.
Create a ${v('dur')} second video about ${v('idea')}, title ${v('title')||'(you choose)'}, for ${v('audience')||'Everybody'}, mood ${v('mood')}.
Animation style: ${v('style')}. Format: ${v('format')}. Main character: ${v('char')}.
Reply ONLY with JavaScript code, no explanation, no markdown. Give it as a downloadable .js file if you can.
Use ONLY this exact format:
const scenes = [
  {
    "duration": 4,
    "caption": "Short caption sentence here",
    "character": "${v('char')}",
    "action": "talking",
    "expression": "neutral",
    "background": "white",
    "prop": "none",
    "camera": "zoom_in"
  }
];
Total duration of all scenes must equal ${v('dur')} seconds.
Each caption must be short, maximum 12 words, for voiceover.
Allowed characters ONLY: ${CHARS.join(', ')}
Allowed actions ONLY: ${ACT.join(', ')}
Allowed expressions ONLY: ${EXP.join(', ')}
Allowed backgrounds ONLY: ${BASIC}, or place-time such as classroom-morning (place: ${PLACES.join(', ')}; time: ${Object.keys(TIMES).join(', ')})
Allowed props ONLY: ${PROP.join(', ')}
Allowed camera ONLY: ${CAM.join(', ')}
If you cannot create a downloadable file, I will reply "show text" and you must show the code as text.`;
}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
$('gen').onclick=makePrompt;
['idea','title','audience','char','mood','style','format','dur'].forEach(id=>$(id).addEventListener('input',()=>$('out').value=''));
$('dl').onclick=()=>{const t=$('out').value||makePrompt();if(t)save(new Blob([t],{type:'text/plain'}),'stickgen-prompt.txt')};
$('copy').onclick=async()=>{
  const t=$('out').value||makePrompt();if(!t)return;
  let ok=true;
  try{await navigator.clipboard.writeText(t)}catch(e){$('out').select();ok=document.execCommand('copy')}
  $('copy').textContent=ok?'Copied':'Select the text and copy';setTimeout(()=>$('copy').textContent='Copy Prompt',2000);
};

/* PARSER: reads data only, never runs code */
function parse(src){
  src=src.replace(/```(?:javascript|js|json)?/gi,'');
  const tok=/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/[^\n]*|\/\*[\s\S]*?\*\//g;
  const at=src.search(/scenes["']?\s*[=:]\s*\[/);
  let s=src.slice(at<0?Math.max(0,src.search(/\[\s*\{/)):at);
  s=s.replace(tok,(m,str)=>str||'');
  s=s.slice(s.indexOf('['));
  s=s.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([A-Za-z_]\w*)(?=\s*:)|,(?=\s*[\]}])/g,(m,str,key)=>{
    if(key)return '"'+key+'"';
    if(!str)return '';
    return str[0]==='"'?str:JSON.stringify(str.slice(1,-1).replace(/\\'/g,"'"));
  });
  let depth=0,inStr=false,end=0;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(inStr){if(c==='\\')i++;else if(c==='"')inStr=false}
    else if(c==='"')inStr=true;
    else if(c==='[')depth++;
    else if(c===']'&&!--depth){end=i+1;break}
  }
  const list=JSON.parse(s.slice(0,end));
  if(!list.length||list.some(x=>!x||typeof x!=='object'))throw Error('No scenes');
  const pick=(v,a,d)=>a.includes(v)?v:d;
  return list.map(x=>({
    duration:Number(x.duration)>0?Number(x.duration):4,
    caption:String(x.caption||x.text||''),
    character:pick(x.character,CHARS,'stickman'),
    action:pick(x.action,ACT,'idle'),
    expression:pick(x.expression,EXP,'neutral'),
    background:pick(x.background,BG,'white'),
    prop:pick(x.prop,PROP,'none'),
    animalType:pick(x.animalType,['dog','cat','horse','cow','sheep','goat','lion','elephant','monkey','bird','duck','rabbit','snake','fish'],'none'),
    camera:pick(x.camera,CAM,'static'),
    textOnly:!!x.textOnly,style:Number(x.style)||0
  }));
}

/* SOUNDS: made in the browser, no files. Edit notes here. */
let mix=null,master=null,beat=-1,lastScene=-1;
function initSound(){
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return;ac=ac||new AudioContextClass();
  if(!mix){mix=ac.createMediaStreamDestination();master=ac.createGain();master.connect(ac.destination);master.connect(mix)}
}
function tone(f,len,vol=.12,type='sine',end=f,wait=0){
  const t=ac.currentTime+wait,o=ac.createOscillator(),v=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(v);v.connect(master);o.start(t);o.stop(t+len);
}
function sounds(s,i,t){
  if(!$('snd').checked||!master)return;
  const n=Math.floor(time*6);if(n===beat)return;
  if(beat<0||i!==lastScene){
    lastScene=i;
    if(s.action==='surprised')tone(300,.35,.2,'triangle',1200);
    else if(s.action==='happy')[523,659,784].forEach((f,k)=>tone(f,.2,.15,'triangle',f,k*.1));
    else if(s.action==='sad')tone(400,.9,.15,'sine',180);
    else if(s.action==='angry')tone(110,.5,.15,'sawtooth',80);
    else tone(600,.12,.15,'sine',900);
  }
  beat=n;
  if(s.action==='walking'&&n%3===0||s.action==='running'&&n%2===0)tone(120,.08,.25,'square',50);
  if(s.action==='talking'&&!audio&&n%2)tone(220+Math.random()*200,.09,.05,'square');
  const low=s.expression==='sad'||s.expression==='angry';
  if(n%3===0)tone((low?[220,262,330,262]:[262,330,392,330])[n/3%4],.45,audio?.025:.06);
}

/* 3D (Three.js) */
let R3=null;
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.8,metalness:0});
function mesh(geo,c,x=0,y=0,z=0,parent){const m=new THREE.Mesh(geo,mat(c));m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);parent.add(m);return m}
const cube=(w,h,d,c,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
const ball=(r,c,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,24,16),c,x,y,z,p);
const rod=(a,b,h,c,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,16),c,x,y,z,p);
function part(geo,c,x,y,z,p){return mesh(geo,c,x,y,z,p)}
const cap=(r,len,c,x,y,z,p)=>part(new THREE.CapsuleGeometry(r,Math.max(.01,len-2*r),8,20),c,x,y,z,p);
function joint(p,x,y){const j=new THREE.Group();j.position.set(x,y,0);p.add(j);return j}
function rig(kind){ /* feet at 0, total height about 4.6 */
  const G=new THREE.Group(),stick=kind==='stickman',bot=kind==='robot',goat=kind==='goat',woman=kind==='human_woman';
  const skin=stick?0x222222:bot?0x9aa5b1:goat?0xd9c3a5:0x9c6644;
  const shirt=stick?0x222222:bot?0x64748b:goat?0x2b9348:woman?0xc2255c:kind==='boy'?0xf59e0b:0x1d4ed8;
  const trousers=stick||bot?skin:0x2f3b52,shoe=stick?0x222222:0x1b1b1b,R=stick?.07:.19;
  const hips=joint(G,0,2.1),torso=joint(hips,0,0);
  const chest=cap(stick?.08:.42,1.5,shirt,0,.72,0,torso);chest.scale.z=.7;
  if(woman)part(new THREE.CylinderGeometry(.36,.66,.8,24),shirt,0,-.15,0,torso);
  const head=joint(torso,0,1.5);
  if(!stick)cap(.14,.4,skin,0,.08,0,head);
  const skull=ball(.5,skin,0,.55,0,head);
  const eyes=[],pupils=[],brows=[];
  for(const x of [-.17,.17]){eyes.push(ball(.085,0xffffff,x,.63,.43,head));pupils.push(ball(.045,bot?0x22d3ee:0x111111,x,.63,.51,head));const b=cap(.025,.2,0x141010,x,.77,.47,head);b.rotation.z=Math.PI/2;brows.push(b)}
  const lip=part(new THREE.TorusGeometry(.13,.025,8,20,Math.PI),0x5a1a1a,0,.34,.49,head);
  if(!bot&&!goat&&!stick){ball(.07,skin,0,.5,.5,head);for(const x of [-.5,.5])ball(.1,skin,x,.55,0,head)}
  const mouth=ball(.09,0x5a1a1a,0,.33,.45,head);mouth.scale.set(1.5,.35,.4);
  if(!stick&&!bot&&!goat){const hair=part(new THREE.SphereGeometry(.53,32,16,0,Math.PI*2,0,Math.PI*.45),0x141010,0,.57,-.02,head);hair.rotation.x=-.3;
    if(woman){ball(.46,0x141010,0,.55,-.2,head);ball(.25,0x141010,0,1.08,-.15,head)}}
  if(bot){cap(.03,.35,0x333333,0,1.2,0,head);ball(.1,0xef4444,0,1.4,0,head)}
  if(goat){for(const k of [-1,1]){part(new THREE.ConeGeometry(.1,.5,16),0x6b4f3a,k*.25,1.12,0,head).rotation.z=-k*.4;ball(.18,skin,k*.58,.65,0,head).scale.set(1.6,.6,.6)}ball(.25,0xf1e3cf,0,.38,.34,head);mouth.position.z=.6}
  G.arms=[];G.legs=[];
  for(const k of [-1,1]){
    const sh=joint(torso,k*(stick?.1:.55),1.25);ball(R,shirt,0,0,0,sh);cap(R*.85,.8,shirt,0,-.4,0,sh);
    const el=joint(sh,0,-.8);ball(R*.8,skin,0,0,0,el);cap(R*.72,.8,skin,0,-.4,0,el);
    const hand=ball(R,skin,0,-.88,0,el);hand.scale.set(.85,1.15,.55);
    const grip=joint(el,0,-.88);G.arms.push({sh,el,grip});
    const hip=joint(hips,k*(stick?.06:.23),0);ball(R*1.15,trousers,0,0,0,hip);cap(R*1.1,1,trousers,0,-.5,0,hip);
    const knee=joint(hip,0,-1);ball(R*.95,trousers,0,0,0,knee);cap(R*.9,1,trousers,0,-.5,0,knee);
    ball(.22,shoe,0,-1,.14,knee).scale.set(.9,.5,1.5);
    G.legs.push({hip,knee});
  }
  const items={},grip=G.arms[1].grip;
  for(const [n,d,c] of [['phone',[.25,.45,.08],0x111111],['book',[.6,.45,.15],0x9d0208],['money',[.6,.3,.05],0x2b9348]])items[n]=cube(...d,c,0,-.1,.2,grip);
  for(const [n,ch] of [['question_mark','?'],['exclamation','!']]){const sp=glow('#ffd23f',ch);sp.position.set(1,4.8,0);G.add(sp);items[n]=sp}
  Object.assign(G,{eyes,pupils,brows,lip,hips,torso,chest,head,skull,mouth,items,base:skull.material.color.getHex(),pose:{}});
  return G;
}
function glow(color,ch){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const gr=x.createRadialGradient(64,64,ch?55:5,64,64,64);gr.addColorStop(0,color);gr.addColorStop(1,color+'00');
  x.fillStyle=gr;x.fillRect(0,0,128,128);
  if(ch){x.fillStyle='#111';x.font='bold 80px sans-serif';x.textAlign='center';x.fillText(ch,64,92)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,fog:false}));
}
let noiseMap=null;
function noise(){
  if(noiseMap)return noiseMap;
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  for(let i=0;i<256;i+=2)for(let j=0;j<256;j+=2){const v=200+Math.random()*55|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i,j,2,2)}
  noiseMap=new THREE.CanvasTexture(c);noiseMap.colorSpace=THREE.SRGBColorSpace;noiseMap.wrapS=noiseMap.wrapT=THREE.RepeatWrapping;noiseMap.repeat.set(6,6);return noiseMap;
}
function tree(x,z,G){cap(.22,2,0x7f5539,x,.9,z,G);ball(.9,0x2d6a4f,x,2.4,z,G);ball(.65,0x40916c,x-.6,2.1,z+.2,G);ball(.65,0x52b788,x+.55,2.7,z+.1,G)}
function house(x,z,c,G){cube(2.4,2,1.8,c,x,1,z,G);const roof=part(new THREE.CylinderGeometry(1.5,1.5,2,3),0x9d3c2f,x,2.7,z,G);roof.rotation.x=-Math.PI/2;cube(.6,1.1,.05,0x6f4518,x,.55,z+.93,G)}
/* WORLD BUILDER: edit counts and colors here */
const SKIN=[0x5c3a21,0x8d5524,0xa86b3c,0xc68642,0xe0ac69],SHIRT=[0x1d4ed8,0xc2255c,0x2b9348,0xf59e0b,0x7c3aed,0xef4444,0x0d9488,0xffffff,0x222222,0xfacc15],PANTS=[0x222222,0x334155,0x1e3a8a,0x6f4518,0x64748b];
function human(n,sit){ /* 500 looks: n = 0..499 */
  const q=new THREE.Group(),skin=SKIN[n%5],shirt=SHIRT[(n/5|0)%10],pants=PANTS[(n/50|0)%5],y=sit?-.35:0;
  cap(.28,.95,shirt,0,1.38+y,0,q);ball(.26,skin,0,2.08+y,0,q);
  ball(n>=250?.3:.27,0x141010,0,2.17+y,-.07,q);
  q.legs=[-.15,.15].map(x=>{const l=joint(q,x,.95+y);cap(.11,sit?.6:.95,pants,0,sit?-.3:-.47,0,l);if(sit)l.rotation.x=-1.5;return l});
  for(const x of [-.36,.36])cap(.08,.75,skin,x,1.38+y,0,q);
  return q;
}
function building(n){ /* 140 kinds: 14 shapes x 10 colors */
  const q=new THREE.Group(),kind=n%14,c=[0xbc6c25,0x8d99ae,0xe5989b,0xf1faee,0x457b9d,0xddb892,0x6d597a,0x84a98c,0xe76f51,0x495057][(n/14|0)%10];
  const h=[3,6,2,2.5,4,5,3.5,7,2.2,4.5,3,5.5,2.8,6.5][kind],w=kind===3||kind===8?2.6:1.8;
  if(kind===7||kind===13)rod(.9,.9,h,c,0,h/2,0,q);else cube(w,h,1.4,c,0,h/2,0,q);
  if(kind===2||kind===4)rod(0,w*.8,1.2,0x7f1d1d,0,h+.6,0,q);
  if(kind===5||kind===7)ball(.8,0xfacc15,0,h,0,q).scale.y=.6;
  if(kind===6){cube(w*.7,1,1.1,c,0,h+.5,0,q);cube(w*.4,.8,.8,c,0,h+1.4,0,q)}
  if(kind===9)rod(.05,.05,1.5,0x222222,0,h+.7,0,q);
  if(kind===11)for(const x of [-.7,0,.7])rod(.12,.12,h,0xffffff,x,h/2,.85,q);
  if(kind===12)cube(w+.3,.15,.8,0xef4444,0,1.3,1,q);
  if(kind!==7&&kind!==13)for(let y=1;y<h-.3;y+=1.1)for(const x of [-.45,.45])cube(.4,.5,.05,kind===10?0x222222:0xbde0fe,x,y,.73,q);
  return q;
}
function world(place,time){
  const G=new THREE.Group(),movers=[],seed=BG.indexOf(place+'-'+time);
  const add=(o,x,y,z)=>{o.position.set(x,y,z);G.add(o);return o};
  const walkers=(count,z)=>{for(let i=0;i<count;i++){const h=add(human((seed*7+i*53)%500),0,0,z-i%3*.9),dir=i%2?1:-1,sp=.7+i%4*.2;h.rotation.y=dir*1.57;
    movers.push(t=>{h.position.x=((((i*2.3+dir*sp*t)%18)+18)%18)-9;const a=Math.sin(t*6+i)*.6;h.legs[0].rotation.x=a;h.legs[1].rotation.x=-a})}};
  const ground={park:0x70a83b,village:0xb08968,beach:0xe9c46a,school_yard:0xc9a66b,harbour:0x64748b,classroom:0xc9ada7,hospital:0xe2e8f0,restaurant:0x9c6644,office_floor:0x8d99ae,mall:0xd9d9d9,stadium:0x2b9348}[place]||0x666666;
  cube(40,.2,30,ground,0,-.1,-5,G);
  if(['classroom','office_floor','hospital','restaurant'].includes(place)){
    cube(18,6,.2,place==='hospital'?0xffffff:0xf1e3cf,0,3,-9,G);
    if(place==='classroom')cube(7,2.4,.1,0x1b4332,0,3.4,-8.85,G);else for(const x of [-5,0,5])cube(2.5,2,.1,0x8ecae6,x,3.5,-8.85,G);
    for(let r=0;r<3;r++)for(const [i,x] of [-6,-4,-2.2,2.2,4,6].entries()){const z=-2-r*2;
      if(place==='hospital'){cube(1.4,.3,.9,0xffffff,x,.7,z,G)}else{cube(1.2,.1,.6,0x6f4518,x,1,z+.55,G);cube(.1,1,.1,0x333333,x,.5,z+.55,G)}
      const h=add(human((seed+r*60+i*11)%500,true),x,0,z);movers.push(t=>h.rotation.y=Math.sin(t+i+r)*.15)}
    add(human((seed*3)%500),-4.5,0,-7.5);
  }else{
    const open=['park','beach','harbour','stadium','airport'].includes(place);
    if(place==='village')for(let i=0;i<7;i++)house(i*3.4-10,-8,SHIRT[(seed+i)%10],G);
    else if(!open)for(let i=0;i<11;i++)add(building((seed*3+i*17+(place==='village'?2:0))%140),i*2.2-11,0,-9-i%2);
    if(place==='park'||place==='school_yard')for(let i=0;i<7;i++)tree(i*3-9,-7,G);
    if(place==='beach'||place==='harbour'){cube(40,.1,8,0x0077b6,0,.05,-11,G);cube(4,.8,1.5,0x7f1d1d,3,.5,-10,G)}
    if(place==='stadium')for(let r=0;r<3;r++){cube(20,.8+r*.8,1,0x94a3b8,0,(.8+r*.8)/2,-6-r,G);for(let i=0;i<10;i++)add(human((seed+r*97+i*13)%500,true),i*2-9,r*.8,-6-r)}
    if(place==='market')for(let i=-3;i<=3;i++){cube(1.6,.8,.8,0x6f4518,i*2.4,.4,-4,G);rod(0,1.2,.6,SHIRT[(i+3)%10],i*2.4,2.6,-4,G);add(human((seed+i*29+200)%500),i*2.4,0,-4.7)}
    if(place==='airport'){cube(9,1.2,1.2,0xffffff,0,2,-8,G);cube(1.5,.15,6,0x94a3b8,0,2,-8,G)}
    if(place==='train_station')for(let i=0;i<4;i++)cube(3,1.8,1.2,0x1d4ed8,i*3.3-5,1.2,-6,G);
    if(place==='bus_stop'){cube(4,.15,1.5,0xfacc15,-3,2.8,-3.5,G);cube(3,1.6,1.4,0xf59e0b,4,1.1,-5,G)}
    if(place==='church'||place==='mosque'){cube(4,4,2,0xf1faee,0,2,-7,G);if(place==='church'){cube(.2,1.5,.2,0x6f4518,0,5,-6,G);cube(1,.2,.2,0x6f4518,0,5.2,-6,G)}else{ball(1.5,0x2a9d8f,0,4,-7,G);rod(.25,.25,6,0xf1faee,3,3,-7,G)}}
    walkers(place==='stadium'?6:place==='city_street'||place==='mall'?22:12,-2.2);
  }
  if(time==='rainy'){const drops=[];for(let i=0;i<120;i++)drops.push(cube(.02,.3,.02,0xdbeafe,(i*7.3)%18-9,0,-(i%8),G));movers.push(t=>drops.forEach((d,i)=>d.position.y=6-((t*8+i*.37)%6)))}
  if(time==='night')for(let i=-2;i<=2;i++){rod(.06,.06,3,0x333333,i*4,1.5,-3.5,G);ball(.25,0xfff3b0,i*4,3.1,-3.5,G).material.emissive.setHex(0xfacc15)}
  if(time==='festival')for(let i=0;i<30;i++)ball(.15,SHIRT[i%10],i*.6-9,4.5+Math.sin(i)*.3,-4,G);
  G.userData={sky:TIMES[time],move:t=>movers.forEach(f=>f(t))};
  return G;
}
function stage(bg){
  const alias={street:'city_street-noon',school:'classroom-noon',crowd:'market-noon'}[bg]||bg;
  if(alias.includes('-'))return world(...alias.split('-'));
  const G=new THREE.Group();
  cube(30,.2,20,{white:0xdddddd,black:0x222222,office:0x8d99ae,street:0x555555,home:0xb08968,school:0xc9ada7,nature:0x70a83b,train:0x777777,air:0xffffff,sea:0x0077b6,underwater:0xc2b280,battlefield:0x8a7a5c,farm:0x70a83b,crowd:0x666666}[bg],0,-.1,0,G);
  if(bg==='office'){cube(2,.15,1,0x6f4518,3,1.4,-1,G);cube(.15,1.4,.8,0x6f4518,2.2,.7,-1,G);cube(.15,1.4,.8,0x6f4518,3.8,.7,-1,G);cube(1,.7,.1,0x111111,3,1.9,-1.2,G)}
  if(bg==='street')for(let i=-4;i<=4;i++){const h=3+(i*i)%4;cube(1.8,h,1,i%2?0x8d99ae:0xbc6c25,i*2,h/2,-6,G)}
  if(bg==='home'){cube(3,.8,1,0xbc4749,-3,.4,-1.5,G);cube(3,1.2,.3,0xbc4749,-3,1,-2,G);cube(1.6,1.3,.1,0x8ecae6,3,3,-3,G)}
  if(bg==='school'){cube(7,3,.2,0x1b4332,0,3,-4,G);cube(2,.08,.1,0xffffff,-1,3.4,-3.8,G)}
  if(bg==='nature'){for(const x of [-6,-3.5,4,6.5])tree(x,-4,G)}
  const movers=[],grp=(x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);G.add(q);return q};
  const wrap=(v,n)=>((v%n)+n)%n-n/2;
  if(bg==='train'){const q=grp(0,0,-4);for(let i=0;i<4;i++){const x=i*3.4-5;cube(3,1.6,1.4,i?0x1d4ed8:0xb91c1c,x,1.4,0,q);for(const k of [-.8,0,.8])cube(.5,.5,.05,0xbde0fe,x+k,1.7,.72,q);for(const k of [-1,1])ball(.35,0x111111,x+k,.4,.6,q)}cube(30,.1,.15,0x333333,0,.05,.6,q);movers.push(t=>q.position.x=wrap(t*3,30))}
  if(bg==='air'){const q=grp(0,4.5,-5);cube(4,.8,.8,0xffffff,0,0,0,q);cube(1,.12,5,0x94a3b8,0,0,0,q);cube(.6,1.2,.1,0xef4444,-1.8,.8,0,q);ball(.42,0x94a3b8,2,0,0,q);movers.push(t=>{q.position.x=wrap(t*3,26);q.position.y=4.5+Math.sin(t)*.3});for(let i=0;i<8;i++)ball(.8,0xffffff,i*3-11,1+i%3*2.5,-9,G).scale.y=.5}
  if(bg==='sea'){const q=grp(0,0,-6);cube(5,1,2,0x7f1d1d,0,.5,0,q);cube(2,1,1.4,0xffffff,-.5,1.5,0,q);rod(.3,.3,1,0x333333,-.5,2.5,0,q);movers.push(t=>{q.position.x=wrap(t,24);q.rotation.z=Math.sin(t*2)*.05})}
  if(bg==='underwater')for(let i=0;i<9;i++){const q=grp(0,.8+i%4,-2-i%3*2);ball(.35,[0xf97316,0xfacc15,0xec4899][i%3],0,0,0,q).scale.x=1.6;rod(0,.3,.4,0xf97316,-.7,0,0,q).rotation.z=-1.57;movers.push(t=>q.position.x=wrap(t*(1+i%3*.4)+i*2.7,18));rod(.08,.15,1.5,0x15803d,i*1.8-7,.7,-4,G)}
  if(bg==='battlefield'){for(const x of [-4.5,4.5]){const q=grp(x,0,-4);cube(2.4,.7,1.4,0x4d5d36,0,.6,0,q);cube(1.1,.5,.9,0x3f4d2c,0,1.2,0,q);rod(.1,.1,1.6,0x222222,x<0?1.2:-1.2,1.25,0,q).rotation.z=1.57}for(let i=0;i<7;i++){const m=ball(.5,0x555555,i*2.2-7,1,-7,G);movers.push(t=>{const k=(t*.5+i*.3)%1;m.position.y=.5+k*4;m.scale.setScalar(.4+k*1.4)})}}
  if(bg==='farm')for(let i=0;i<3;i++){const q=grp(0,0,-3-i*2),c=[0x7f5539,0x222222,0xd9c3a5][i];cube(1.8,.8,.6,c,0,1.4,0,q);cube(.4,1,.4,c,.9,2,0,q).rotation.z=-.5;cube(.8,.4,.4,c,1.4,2.45,0,q);const legs=[-.7,-.4,.4,.7].map(x=>rod(.1,.08,1.1,c,x,.6,0,q));movers.push(t=>{q.position.x=wrap(t*(2.5+i*.6)+i*5,20);q.position.y=Math.abs(Math.sin(t*9+i))*.25;legs.forEach((l,k)=>l.rotation.z=Math.sin(t*9+(k>1?2:0))*.6)})}
  if(bg==='crowd')for(let i=0;i<14;i++){const q=grp(i%7*1.7-5,0,i<7?-3:-5),c=[0x1d4ed8,0xc2255c,0x2b9348,0xf59e0b][i%4];rod(.25,.4,1.6,c,0,1,0,q);ball(.35,0x8d5524,0,2.2,0,q);movers.push(t=>q.position.y=Math.abs(Math.sin(t*3+i))*.15)}
  G.userData.move=t=>movers.forEach(f=>f(t));
  return G;
}
const HUE={K:0x222222,W:0xffffff,R:0xd62828,G:0x2b9348,B:0x1d4ed8,Y:0xfacc15,O:0xf77f00,N:0x6f4518,S:0x9ca3af,P:0xf472b6,L:0x8ecae6,T:0xddb892,D:0x1b5e20,V:0x7c3aed,E:0x555b66};
const set=t=>new Set(t.split(' '));
const HAND=set('phone laptop book money bag key umbrella cup bottle glasses rice_plate chicken bread egg apple banana pizza burger cake suya garri_bowl soft_drink water_bottle pot frying_pan school_bag pen pencil notebook file briefcase microphone camera certificate gun_toy sword shield rope gift_box trophy football whistle handcuffs megaphone torch_light shovel axe');
const TORSO=set('agbada native_wear suit wedding_dress school_uniform police_uniform doctor_coat necklace medal jersey angel_wings');
const HEAD=set('hijab cap gele headphones earphones face_mask santa_hat');
const FLY=set('bird butterfly mosquito drone');
const SIZE={rat:.8,cat:1.1,dog:1.6,chicken_animal:1,fish:1.1,snake:1.8,monkey:1.8,bird:.8,butterfly:.7,mosquito:.5,drone:1.3,cow:3,horse:3.4,elephant:4.5,lion:2.6};
for(const n of 'shoes slippers wristwatch handbag blender kettle toaster plate spoon fork knife_kitchen chopping_board toothbrush soap towel pillow hanger iron tablet speaker powerbank charger wifi_router game_controller smartwatch usb_drive memory_card projector cctv_camera pos_machine credit_card cash_bundle coin piggy_bank calculator invoice price_tag barcode_scanner receipt gold_bar stethoscope syringe medicine_bottle bandage thermometer first_aid_box xray sanitizer blood_bag basketball tennis_racket boxing_gloves dumbbell skipping_rope playing_cards dice ping_pong wedding_ring'.split(' '))HAND.add(n);
const BIG=set('airport stadium cinema library university prison court_house fire_station bakery pharmacy barber_shop salon mechanic_workshop warehouse farm_house tornado volcano waterfall ambulance car bus danfo_bus truck airplane boat train mountain house duplex bungalow shop school_building church mosque hospital bank office_building hotel restaurant police_station filling_station bridge');
function makeProp(name){
  const {e,r}=PROPS[name],G=new THREE.Group(),inner=new THREE.Group();G.add(inner);
  if(!r){
    const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='96px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);
    const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
    const count=/rain$|snow|sparkles|fireworks|confetti/.test(name)?30:1;
    for(let i=0;i<count;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map,depthWrite:false,fog:false}));if(count>1)sp.scale.setScalar(.35);inner.add(sp)}
    G.userData={sprite:true,count};return G;
  }
  for(const part of r.split(' ')){
    const k=part[0],c=HUE[part[1]],[x,y,a,b,d,z=0]=part.slice(2).split(',').map(Number);
    if(k==='b'){const [,,w,h,dp,bz=0]=part.slice(2).split(',').map(Number);cube(w,h,dp,c,x,y,bz,inner);continue}
    const zz=k==='s'?(b||0):(d||0);
    const geo=k==='s'?new THREE.SphereGeometry(a,20,14):k==='n'?new THREE.ConeGeometry(a,b,20):k==='t'?new THREE.TorusGeometry(a,b,10,28):new THREE.CylinderGeometry(a,a,b,20);
    const m=mesh(geo,c,x,y,zz,inner);
    if(k==='h')m.rotation.z=Math.PI/2;
    if(k==='f')m.rotation.x=Math.PI/2;
  }
  if(TORSO.has(name)||HEAD.has(name)){G.scale.setScalar(.1);return G}
  const box3=new THREE.Box3().setFromObject(inner),size=box3.getSize(new THREE.Vector3()),mid=box3.getCenter(new THREE.Vector3());
  inner.position.set(-mid.x,-box3.min.y,-mid.z);
  const target=SIZE[name]||(HAND.has(name)?.75:BIG.has(name)?5:2.2);
  G.scale.setScalar(target/Math.max(size.x,size.y,size.z));
  G.userData={base:G.scale.x};return G;
}
function showProp(name,c,tall,t){
  R3.props=R3.props||{};
  for(const k in R3.props)R3.props[k].visible=false;
  if(!PROPS[name])return;
  const o=R3.props[name]=R3.props[name]||makeProp(name);o.visible=true;
  if(o.userData.sprite){
    R3.scene.add(o);const list=o.children[0].children;
    if(o.userData.count>1)list.forEach((sp,i)=>sp.position.set((i*1.37)%6-3,5.5-((t*(name==='rain'?6:1)+i*.41)%5.5),(i%5)*.4-1));
    else if(/sun|moon|cloud|rainbow|lightning/.test(name)){list[0].position.set(tall?.8:2.8,5,-2);list[0].scale.setScalar(1.8)}
    else{list[0].position.set(c.position.x+1,4.6+Math.sin(t*3)*.15,.3);list[0].scale.setScalar(1)}
  }else if(TORSO.has(name))c.torso.add(o);
  else if(HEAD.has(name))c.head.add(o);
  else if(FLY.has(name)){R3.scene.add(o);o.position.set((tall?1:2)+Math.sin(t*2)*.3,3.5+Math.sin(t*5)*.3,0)}
  else if(HAND.has(name)){c.arms[1].grip.add(o);o.position.set(0,-.35,.25)}
  else{R3.scene.add(o);const big=BIG.has(name);o.scale.setScalar(o.userData.base*(tall&&big?.6:1));
    o.position.set(big?(tall?0:3.5):(tall?1.1:2.3),0,big?-6:-1.2)}
}
function setup3d(){
  const renderer=new THREE.WebGLRenderer({antialias:true}),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,16/9,.1,100);
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xdff1ff,0x8a6f4d,1.4));
  const sun=new THREE.DirectionalLight(0xfff1d6,2.2);sun.position.set(4,9,6);sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<800?1024:2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  scene.fog=new THREE.Fog(0xffffff,14,38);
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.6,24,16),new THREE.MeshStandardMaterial({color:0xffd60a,emissive:0xffb703,emissiveIntensity:2,fog:false}));
  const halo=glow('#ffe08a');halo.scale.set(4,4,1);orb.add(halo);orb.position.set(6,6.5,-14);scene.add(orb);
  const stool=rod(.5,.5,.9,0x6f4518,0,.45,-.2,scene);
  return{renderer,scene,camera,sun,orb,stool,rigs:{},stages:{},last:0};
}
const ease=x=>x*x*(3-2*x);
/* ===== 12 REALISM SYSTEMS ===== */
const SYS={ik:'Inverse kinematics',gait:'Procedural gait',verlet:'Verlet hair and rope',squash:'Squash and stretch',antic:'Anticipation and follow-through',second:'Secondary motion',light:'Shadow and rim light',parallax:'Parallax layers',particles:'Particles',blur:'Motion blur and shake',face:'Procedural face',cloth:'Cloth simulation',pbr:'PBR roughness/metal maps',ragdoll:'Ragdoll on fall',sss:'Skin subsurface scattering',gi:'Bounce light + SSAO',soft:'Soft following shadows',collide:'Cloth body collision',fog:'Volumetric fog + god rays',dof:'Depth of field + bloom',aa:'Anti-aliasing',instance:'GPU instancing + LOD',normal:'Normal maps'};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* 1. two-bone IK: put the end of the limb on target T (parent space) */
function solveIK(top,mid,T,l1,l2,pole){
  const d=T.clone().sub(top.position),len=clamp(d.length(),.25,l1+l2-.001),dir=d.normalize();
  const a=Math.acos(clamp((l1*l1+len*len-l2*l2)/(2*l1*len),-1,1));
  const side=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();
  const up=dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a));
  const fore=dir.clone().multiplyScalar(len).addScaledVector(up,-l1).normalize();
  const x=dir.clone().cross(side).normalize();if(x.x<0)x.negate();
  const y=up.clone().negate(),z=x.clone().cross(y);
  top.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));
  mid.rotation.set(Math.atan2(-fore.dot(z),fore.dot(up)),0,0);
}
/* 5. damped spring: overshoots, then settles (follow-through) */
function spring(o,k,target,dt,stiff=120,damp=13){o.v=o.v||{};o.v[k]=(o.v[k]||0)+((target-o[k])*stiff-(o.v[k]||0)*damp)*dt;o[k]+=o.v[k]*dt}

/* 3 + 12. Verlet points and sticks: hair, rope, cape, flag, curtain */
function sim(cols,rows,gap,color,pinned){
  const pts=[],links=[];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const rest=V((i-(cols-1)/2)*gap,-j*gap,0);pts.push({p:rest.clone(),o:rest.clone(),rest,pin:pinned(i,j)});const n=j*cols+i;if(i)links.push([n,n-1]);if(j)links.push([n,n-cols])}
  let mesh;
  if(cols>1){const geo=new THREE.PlaneGeometry(1,1,cols-1,rows-1);mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.8,side:THREE.DoubleSide}))}
  else{mesh=new THREE.Group();for(let j=0;j<rows;j++)ball(gap*.75*(1-j/rows*.5),color,0,0,0,mesh)}
  mesh.frustumCulled=false;
  return{pts,links,mesh,gap,cols};
}
function stepSim(c,anchor,dt,wind,live,back,balls){
  for(const q of c.pts){
    if(q.pin||!live){q.p.copy(q.rest).add(anchor);q.o.copy(q.p);continue}
    const vel=q.p.clone().sub(q.o).multiplyScalar(.96);q.o.copy(q.p);
    q.p.add(vel).add(V(wind*.4,-9,wind).multiplyScalar(dt*dt));
  }
  if(live)for(let n=0;n<4;n++)for(const [a,b] of c.links){
    const A=c.pts[a],B=c.pts[b],d=B.p.clone().sub(A.p),len=d.length()||1;d.multiplyScalar((len-c.gap)/len);
    if(!A.pin)A.p.addScaledVector(d,B.pin?1:.5);if(!B.pin)B.p.addScaledVector(d,A.pin?-1:-.5);
  }
  if(balls&&live)for(const q of c.pts)if(!q.pin)for(const [m,r] of balls){const d=q.p.clone().sub(m),l=d.length();if(l<r&&l>0)q.p.copy(m).addScaledVector(d,r/l)}
  if(back!==undefined&&!balls)for(const q of c.pts)q.p.z=Math.min(q.p.z,back);
  if(c.cols>1){const at=c.mesh.geometry.attributes.position;c.pts.forEach((q,i)=>at.setXYZ(i,q.p.x,q.p.y,q.p.z));at.needsUpdate=true;c.mesh.geometry.computeVertexNormals()}
  else c.pts.forEach((q,i)=>c.mesh.children[i].position.copy(q.p));
}

/* 9. particles */
function makeDust(){
  const N=400,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(N*3),3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:.11,vertexColors:true,transparent:true,opacity:.85}));pts.frustumCulled=false;
  return{pts,list:Array.from({length:N},()=>({life:0,p:V(0,-99,0),v:V(),g:0})),next:0};
}
function emit(d,n,pos,spread,vy,g,color){
  const col=new THREE.Color(color),at=d.pts.geometry.attributes.color;
  while(n--){const i=d.next++%d.list.length,q=d.list[i];q.life=.4+Math.random()*.5;q.g=g;q.p.copy(pos);q.v.set((Math.random()-.5)*spread,vy*(.5+Math.random()),(Math.random()-.5)*spread);at.setXYZ(i,col.r,col.g,col.b)}
  at.needsUpdate=true;
}
function stepDust(d,dt){
  const at=d.pts.geometry.attributes.position;
  d.list.forEach((q,i)=>{q.life-=dt;if(q.life>0){q.v.y-=q.g*dt;q.p.addScaledVector(q.v,dt)}else q.p.y=-99;at.setXYZ(i,q.p.x,q.p.y,q.p.z)});at.needsUpdate=true;
}

function extras(){
  const {scene}=R3;
  R3.rim=new THREE.DirectionalLight(0x9fd0ff,2.5);R3.rim.position.set(-4,5,-6);scene.add(R3.rim);
  R3.blob=new THREE.Mesh(new THREE.CircleGeometry(.8,32),new THREE.MeshBasicMaterial({color:0,transparent:true,depthWrite:false}));R3.blob.rotation.x=-Math.PI/2;scene.add(R3.blob);
  /* 8. three silhouette layers */
  R3.layers=[[-13,0x3f6b4f],[-18,0x5b8a86],[-24,0x87a9c4]].map(([z,c],n)=>{const L=new THREE.Group();for(let i=-6;i<=6;i++)ball(2+((i*i+n*3)%5)*.4,c,i*3.2+n,-.6+n*.8,z,L).castShadow=false;scene.add(L);return L});
}

function actor(key,kind){
  const c=rig(kind);R3.scene.add(c);
  const hairy=['human_woman','human_man','boy'].includes(kind);
  c.fx={pose:{y:0},last:'',since:9,dist:0,prevY:0,impact:0,lagY:0,lagX:0,prevX:0,step:0,
    hair:sim(1,kind==='human_woman'?8:3,.13,0x141010,(i,j)=>!j),
    cape:sim(7,9,.17,0x7c3aed,(i,j)=>!j),
    flag:sim(9,6,.25,0xef4444,i=>!i),curtain:sim(9,11,.28,0xb91c1c,(i,j)=>!j),
    rope:sim(1,14,.22,0xb08968,(i,j)=>!j),dust:makeDust(),trail:document.createElement('canvas'),hairy};
  for(const n of ['hair','cape','flag','curtain','rope'])R3.scene.add(c.fx[n].mesh);
  R3.scene.add(c.fx.dust.pts);
  return c;
}

function pass(s,t,p,W,H,F,key,dt){
  const {renderer,scene,camera,rigs,stages}=R3,tall=H>W,bg=s.background,id=s.character+key;
  if(!rigs[id])rigs[id]=actor(key,s.character);
  for(const k in rigs){const r=rigs[k],on=k===id;r.visible=on;for(const n of ['hair','cape','flag','curtain','rope'])r.fx[n].mesh.visible=false;r.fx.dust.pts.visible=on&&F.particles}
  for(const k in stages)stages[k].visible=k===bg;
  const c=rigs[id],x=c.fx,a=s.action,moving=a==='walking'||a==='running',size=s.character==='boy'?.75:1;
  const indoor=/office|home|classroom|hospital|restaurant|black|white/.test(bg);
  const range=tall?1:3.5,dur=Math.max(1,t/Math.max(p,.001)),speed=moving?Math.max(2*range/dur,a==='running'?3.2:1.2):0;
  if(x.last!==a+s.caption){x.last=a+s.caption;x.since=0}x.since+=dt;

  /* base pose (FK) */
  const w=Math.sin(t*(a==='running'?11:6));
  const T={sx0:0,sx1:0,sz0:-.14,sz1:.14,e0:-.15,e1:-.15,h0:0,h1:0,k0:0,k1:0,nx:0,nz:Math.sin(t*.8)*.04,lean:0,y:0,turn:Math.sin(t*.6)*.12};
  if(a==='talking')Object.assign(T,{sx1:-.5,e1:-1.2+Math.sin(t*5)*.3,nx:Math.sin(t*7)*.08});
  if(moving)Object.assign(T,{h0:w*.55,h1:-w*.55,k0:.4,k1:.4,sx0:-w*.6,sx1:w*.6,e0:-.5,e1:-.5,y:Math.abs(w)*.08,lean:a==='running'?.25:.07,turn:1.45});
  if(a==='pointing')Object.assign(T,{sx1:-1.55,e1:0});
  if(a==='thinking')Object.assign(T,{sx1:-.7,e1:-2.2,nz:.15});
  if(a==='surprised')Object.assign(T,{sz0:-2.4,sz1:2.4,y:Math.abs(Math.sin(Math.min(t*4,Math.PI)))*.8});
  if(a==='happy')Object.assign(T,{sz0:-2.5,sz1:2.5,y:Math.abs(Math.sin(t*5))*.45});
  if(a==='sad')Object.assign(T,{nx:.45,lean:.18});
  if(a==='angry')Object.assign(T,{sx0:-.5,sx1:-.5,e0:-1.6,e1:-1.6,nz:Math.sin(t*20)*.08});
  if(a==='waving')Object.assign(T,{sz1:2.2,sx1:Math.sin(t*8)*.35});
  if(a==='sitting')Object.assign(T,{h0:-1.55,h1:-1.55,k0:1.55,k1:1.55,y:-1});

  /* 5. anticipation: dip the opposite way first, then spring past and settle */
  const P=x.pose,wind=F.antic&&x.since<.18&&!moving;
  for(const k in T){
    if(P[k]===undefined)P[k]=T[k];
    let goal=T[k];if(wind&&k!=='turn')goal=k==='y'?-.18:-T[k]*.25;
    if(F.antic)spring(P,k,goal,dt,k==='y'?220:130,14);else P[k]+=(goal-P[k])*(1-Math.exp(-14*dt));
  }
  c.arms.forEach((m,i)=>{m.sh.rotation.set(P['sx'+i],0,P['sz'+i]);m.el.rotation.set(P['e'+i],0,0)});
  c.legs.forEach((m,i)=>{m.hip.rotation.set(P['h'+i],0,0);m.knee.rotation.set(P['k'+i],0,0)});
  c.head.rotation.set(P.nx,0,P.nz);c.torso.rotation.set(P.lean,0,0);
  const rootX=moving?-range+2*range*p:0;let y=P.y;

  /* 2. gait: stride and step rate follow speed, so feet do not slide */
  let phase=0;
  if(F.gait&&moving){
    const stride=clamp(.5+speed*.25,.7,1.4);phase=(speed*t/(2*stride*size))%1;
    y=-.12+Math.abs(Math.sin(phase*Math.PI*2))*(a==='running'?.16:.07);
    c.legs.forEach((m,i)=>{
      const q=(phase+i*.5)%1,stance=q<.5,u=(q%.5)*2;
      const fz=stance?stride*(.5-u):stride*(ease(u)-.5),fy=.14+(stance?0:Math.sin(u*Math.PI)*(a==='running'?.7:.3));
      solveIK(m.hip,m.knee,V(m.hip.position.x,fy-2.1-y,fz),1,1,V(0,0,1));
    });
  }
  /* 1. IK: feet stay planted, hands reach real targets */
  if(F.ik){
    if(!moving&&a!=='sitting'&&y<.05)c.legs.forEach((m,i)=>solveIK(m.hip,m.knee,V((i?1:-1)*.34,.12-2.1-y,.05),1,1,V(0,0,1)));
    const R={talking:[.75,.6+Math.sin(t*5)*.25,.9],pointing:[.8,1.35,1.6],thinking:[.08,1.72,.55],waving:[1.25+Math.sin(t*8)*.35,2.45,.2]}[a];
    if(R&&!wind)solveIK(c.arms[1].sh,c.arms[1].el,V(...R),.8,.88,V(.6,-.4,-1));
  }

  /* 4. squash and stretch */
  const vy=(y-x.prevY)/Math.max(dt,.001);
  if(x.prevY>.12&&y<=.12){x.impact=1;if(F.particles)emit(x.dust,30,V(rootX,.1,0),3,1.2,4,0xc2a878)}
  x.prevY=y;x.impact*=Math.exp(-7*dt);
  const sy=F.squash?clamp(1+Math.abs(vy)*.045-x.impact*.22,.75,1.2):1;
  c.scale.set(size/Math.sqrt(sy),size*sy,size/Math.sqrt(sy));c.rotation.y=P.turn;c.position.set(rootX,y*size,0);

  /* 6. secondary motion: head, arms and hips trail behind the body */
  const vx=(rootX-x.prevX)/Math.max(dt,.001);x.prevX=rootX;
  spring(x,'lagY',clamp(vy,-4,4),dt,60,7);spring(x,'lagX',clamp(vx,-4,4),dt,50,7);
  c.hips.rotation.y=0;
  if(F.second){c.head.rotation.x+=x.lagY*.07+Math.sin(t*2-1)*.03;c.head.rotation.z+=x.lagX*.03;c.arms.forEach((m,i)=>m.sh.rotateZ((i?-1:1)*x.lagY*.09));c.hips.rotation.y=Math.sin(t*(moving?6:1.2)-.6)*(moving?.12:.04)}

  /* 11. face: blink, eye look, mouth emotion */
  const mood=a==='happy'?'happy':a==='sad'?'sad':a==='angry'?'angry':a==='surprised'?'surprised':s.expression;
  const blink=F.face&&(t+.7)%3.1<.13?.1:1,lx=F.face?Math.sin(t*1.3)*.025+(a==='pointing'?.035:0):0,ly=F.face&&a==='thinking'?.035:0;
  c.eyes.forEach((e,i)=>{e.scale.y=blink*(F.face&&mood==='surprised'?1.35:1);c.pupils[i].scale.y=blink;c.pupils[i].position.set((i?.17:-.17)+lx,.63+ly,.51)});
  c.brows.forEach((b,i)=>{b.visible=F.face;b.position.y=mood==='surprised'?.84:.77;b.rotation.z=Math.PI/2+(i?1:-1)*(mood==='angry'?.4:mood==='sad'?-.4:0)});
  const curve=F.face&&a!=='talking'&&(mood==='happy'||mood==='sad'||mood==='angry');
  c.lip.visible=curve;c.mouth.visible=!curve;c.lip.rotation.z=mood==='happy'?Math.PI:0;
  c.mouth.scale.y=a==='talking'?.35+Math.abs(Math.sin(t*11)):a==='surprised'?1.3:.35;
  c.skull.material.color.setHex(a==='angry'?0xc1443c:c.base);
  c.chest.scale.y=1+Math.sin(t*2)*.012;
  for(const n in c.items)c.items[n].visible=false;
  showProp(s.prop==='none'&&a==='thinking'?'question_mark':s.prop,c,tall,t);
  R3.stool.visible=a==='sitting';
  c.hips.position.set(0,2.1,0);
  if(a==='fall'){if(F.ragdoll)ragdoll(c,x,dt);else{x.doll=null;c.rotation.set(-Math.min(1.5,x.since*3),0,0);c.position.y=.3}}else x.doll=null;
  c.updateMatrixWorld(true);

  /* 3 + 12. hair, rope, cape, flag or curtain */
  const breeze=Math.sin(t*2.3)*2+Math.sin(t*5.1),drag=-speed;
  if(F.verlet){
    if(x.hairy){x.hair.mesh.visible=true;stepSim(x.hair,c.head.localToWorld(V(0,.8,-.5)),dt,drag+breeze*.4,true,moving?undefined:-.45)}
    if(s.prop==='rope'){x.rope.mesh.visible=true;stepSim(x.rope,V(tall?-1.2:-2.4,4.2,-.5),dt,breeze*2,true)}
  }
  if(F.cloth){x.cape.mesh.visible=true;stepSim(x.cape,c.torso.localToWorld(V(0,1.28,-.45)),dt,drag*2-1+breeze*.5,true,moving?undefined:-.5,F.collide?[...[0,.45,.9,1.25].map(h=>[c.torso.localToWorld(V(0,h,0)),.5*size]),...c.legs.map(l=>[l.hip.localToWorld(V(0,-.55,0)),.3*size])]:null)}
  const big=indoor?x.curtain:x.flag;big.mesh.visible=true;
  stepSim(big,V(tall?-1.3:-4,indoor?4.6:4.4,-3),dt,breeze*3+3,F.cloth);

  /* 9. dust, sweat, rain */
  if(F.particles){
    const step=Math.floor(phase*2);if(F.gait&&moving&&step!==x.step){x.step=step;emit(x.dust,8,V(rootX,.1,0),1.2,.6,2,0xc2a878)}
    if((a==='running'||a==='angry')&&Math.random()<dt*14)emit(x.dust,1,c.head.localToWorld(V(.45,.8,.2)),1,1,6,0x7dd3fc);
    if(/rain/.test(bg))emit(x.dust,4,V((Math.random()-.5)*10,6,(Math.random()-.5)*4),.3,-6,9,0xbfdbfe);
  }
  stepDust(x.dust,dt);

  /* 7. contact shadow and rim light */
  R3.rim.visible=R3.blob.visible=F.light;
  R3.blob.position.set(rootX,.02,0);const lift=Math.max(0,y);R3.blob.scale.setScalar(size*(1-lift*.3));R3.blob.material.opacity=clamp(.4-lift*.3,.1,.4);

  /* camera, 8. parallax, 10. shake */
  const q=ease(Math.min(1,p)),d=7*(s.camera==='zoom_in'?1-.15*q:s.camera==='zoom_out'?.85+.15*q:1);
  const pan=F.parallax?Math.sin(t*.5)*.8+rootX*.2:0;
  R3.layers.forEach((L,i)=>{L.visible=F.parallax&&!indoor&&bg!=='underwater';L.position.x=pan*(.3+i*.25)});
  let shake=s.camera==='shake'?.05:0;if(F.blur)shake+=x.impact*.12+(a==='angry'?.03:a==='running'?.015:0);
  camera.aspect=W/H;camera.updateProjectionMatrix();camera.position.set(pan+Math.sin(t*47)*shake,2.2+Math.cos(t*53)*shake,d);camera.lookAt(pan*.4,2.4*size,0);
  film(c,x,s,F,dt,rootX,indoor,bg,d);

  /* 10. motion blur: keep part of the last frame during fast action */
  const tr=x.trail;if(tr.width!==W||tr.height!==H){tr.width=W;tr.height=H}
  const fast=F.blur&&(a==='running'||a==='surprised'||a==='angry'||x.impact>.2||s.camera==='shake'),tg=tr.getContext('2d');
  tg.globalAlpha=fast?.55:1;tg.drawImage(renderer.domElement,0,0,W,H);
  return tr;
}

/* ===== FILM LOOK ===== */
function texture(normal){
  const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);
  const h=Array.from({length:n*n},()=>Math.random()),at=(i,j)=>h[((j+n)%n)*n+(i+n)%n];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4,v=150+at(i,j)*105;
    im.data.set(normal?[128+(at(i-1,j)-at(i+1,j))*90,128+(at(i,j-1)-at(i,j+1))*90,255,255]:[v,v,v,255],k)}
  x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);return t;
}
const scatter={value:0};
function prepare(root,skin){ /* attach maps once; switches only change numbers */
  root.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial||m.userData.ready)return;
    m.userData={ready:1,metal:skin===0x9aa5b1&&m.color.getHex()===skin?.7:0};
    m.roughnessMap=R3.rough;m.normalMap=R3.bumps;
    if(skin!==undefined&&m.color.getHex()===skin){
      m.onBeforeCompile=sh=>{sh.uniforms.uSSS=scatter;sh.fragmentShader='uniform float uSSS;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=(diffuseColor.rgb*.5+vec3(.12,.02,.01))*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.)*uSSS;')};
      m.customProgramCacheKey=()=>'sss';
    }
    m.needsUpdate=true;R3.mats.add(m)});
}
/* 10. instancing + LOD: same background set, drawn as instances or one by one */
function crowdSet(kind,instanced){
  const G=new THREE.Group(),o=new THREE.Object3D(),n=40;
  const parts=kind==='tree'?[[new THREE.CylinderGeometry(.15,.22,1.6,8),0x7f5539,.8],[new THREE.SphereGeometry(.9,14,10),0x2d6a4f,2.2]]
    :kind==='chair'?[[new THREE.BoxGeometry(.7,.12,.7),0x6f4518,.6],[new THREE.BoxGeometry(.7,.7,.1),0x6f4518,1]]
    :[[new THREE.CapsuleGeometry(.28,.8,4,10),0x1d4ed8,1],[new THREE.SphereGeometry(.27,12,10),0x8d5524,1.95]];
  const spot=i=>[(i%20-9.5)*1.7+(i*7%5)*.2,-12-(i/20|0)*3-(i%3)*.6];
  for(const [geo,color,y] of parts){
    const material=mat(color);
    if(instanced)for(const [from,to,g2] of [[0,20,geo],[20,n,kind==='chair'?geo:new THREE.IcosahedronGeometry(geo.parameters.radius||.2,0)]]){
      const far=from&&(y<1.5&&kind==='tree'||kind==='crowd'&&y<1.5)?geo:g2,im=new THREE.InstancedMesh(far,material,to-from);
      for(let i=from;i<to;i++){const [px,pz]=spot(i);o.position.set(px,y,pz);o.updateMatrix();im.setMatrixAt(i-from,o.matrix)}G.add(im)}
    else for(let i=0;i<n;i++){const [px,pz]=spot(i);mesh(geo,color,px,y,pz,G).castShadow=false}
  }
  return G;
}
/* 4, 7, 8, 9: one post-processing shader */
function makePost(){
  const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthTexture:new THREE.DepthTexture(4,4)});
  const u={map:{value:rt.texture},depth:{value:rt.depthTexture},px:{value:new THREE.Vector2()},near:{value:.1},far:{value:100},focus:{value:7},time:{value:0},ao:{value:0},dof:{value:0},fog:{value:0},sun:{value:new THREE.Vector2(.8,.85)},tint:{value:new THREE.Color()}};
  const material=new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
uniform sampler2D map,depth;uniform vec2 px,sun;uniform float near,far,focus,time,ao,dof,fog;uniform vec3 tint;varying vec2 v;
float dist(vec2 q){return near*far/(far-texture2D(depth,q).x*(far-near));}
void main(){
 vec3 c=texture2D(map,v).rgb;float d=dist(v),occ=0.,blur=clamp(abs(d-focus)/12.,0.,1.)*dof;
 vec3 soft=vec3(0.),glow=vec3(0.);
 for(int i=0;i<12;i++){float a=float(i)*2.4,r=(float(i)+1.)/12.;vec2 o=vec2(cos(a),sin(a))*r*px;
  soft+=texture2D(map,v+o*7.*blur).rgb;glow+=max(texture2D(map,v+o*22.).rgb-.85,0.);
  float diff=d-dist(v+o*14.);occ+=step(.05,diff)*step(diff,.8);}
 c=mix(c,soft/12.,step(.01,blur));c+=glow/12.*1.2*dof;c*=1.-occ/12.*.6*ao;
 float haze=(1.-exp(-max(d-7.,0.)*.05))*(1.-v.y*.6)*(.85+.15*sin(v.x*9.+time*.6)*sin(v.y*7.-time*.4));
 c=mix(c,tint,clamp(haze*fog,0.,.8));
 vec2 step2=(sun-v)/18.;vec2 q=v;float ray=0.;
 for(int i=0;i<18;i++){q+=step2;ray+=step(.9995,texture2D(depth,q).x)*(1.-float(i)/18.);}
 c+=vec3(1.,.85,.55)*ray/18.*.45*fog*max(0.,1.-distance(v,sun));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
  const quad=new THREE.Scene();quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),material));
  return{rt,u,quad,cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1)};
}
function filmSetup(){
  const {scene,renderer,sun}=R3;
  Object.assign(R3,{rough:texture(),bumps:texture(true),mats:new Set(),sets:{},posts:{},tick:0,quality:1,slow:0});
  R3.bounce=new THREE.DirectionalLight(0xc2a878,0);R3.bounce.position.set(0,-5,3);scene.add(R3.bounce,sun.target);
  renderer.info.autoReset=false;
}
function film(c,x,s,F,dt,rootX,indoor,bg,d){
  const {scene,renderer,camera,sun,stages,sets}=R3;
  if(R3.tick++%30===0){prepare(c,c.base);prepare(stages[bg]);for(const k in R3.props||{})prepare(R3.props[k])}
  for(const m of R3.mats){m.normalScale.setScalar(F.normal?.6:0);m.roughness=F.pbr?.85:1;m.metalness=F.pbr?m.userData.metal:0}
  scatter.value=F.sss?.55:0;
  R3.bounce.intensity=F.gi?.8:0;R3.bounce.color.set(indoor?0xd9a066:0xb5c98e);
  sun.castShadow=F.soft;const sx=F.soft?rootX:0;sun.position.set(sx+4,9,6);sun.target.position.set(sx,0,0);
  const kind=indoor?'chair':/street|market|crowd|stadium|mall|church|mosque/.test(bg)?'crowd':/underwater|air|sea/.test(bg)?'':'tree';
  for(const k in sets)sets[k].visible=false;
  if(kind&&bg!=='white'&&bg!=='black'){const id=kind+(F.instance?1:0);if(!sets[id])scene.add(sets[id]=crowdSet(kind,F.instance));sets[id].visible=true}
  /* mobile LOD: lower the render size if frames are slow */
  R3.slow+=((dt>.032?1:0)-R3.slow)*.03;R3.quality=R3.slow>.6?.65:R3.slow<.2?1:R3.quality;
  const W=Math.round(renderer.domElement.width*R3.quality),H=Math.round(renderer.domElement.height*R3.quality),samples=F.aa?4:0;
  let post=R3.posts[samples];if(!post){post=R3.posts[samples]=makePost();post.rt.samples=samples}
  const u=post.u;
  if(post.rt.width!==W||post.rt.height!==H)post.rt.setSize(W,H);
  u.px.value.set(1/W,1/H);u.time.value=time;u.focus.value=camera.position.distanceTo(c.position.clone().setY(2.4));
  u.ao.value=F.gi?1:0;u.dof.value=F.dof?1:0;u.fog.value=F.fog?1:0;u.tint.value.copy(scene.fog.color);u.sun.value.set(indoor?.15:.82,.85);
  renderer.info.reset();renderer.setRenderTarget(post.rt);renderer.render(scene,camera);
  renderer.setRenderTarget(null);renderer.render(post.quad,post.cam);
}
/* 2. ragdoll: Verlet points drive the limbs when the action is "fall" */
function ragdoll(c,x,dt){
  if(!x.doll){
    const P=[[0,2.1,0],[0,3.6,0],[0,4.15,.1],[-.8,2.1,.2],[.8,2.1,.2],[-.35,.12,0],[.35,.12,0]].map((a,i)=>({p:V(...a),o:V(a[0],a[1],a[2]+(i<3?i*.06+.02:0))}));
    x.doll={P,L:[[0,1,1.5],[1,2,.55],[1,3,1.55],[1,4,1.55],[0,5,1.95],[0,6,1.95],[5,6,.8],[3,4,1.4]]};
  }
  const {P,L}=x.doll;
  for(const q of P){const v=q.p.clone().sub(q.o).multiplyScalar(.985);q.o.copy(q.p);q.p.add(v);q.p.y-=12*dt*dt}
  for(let n=0;n<6;n++){
    for(const [a,b,len] of L){const d=P[b].p.clone().sub(P[a].p),l=d.length()||1;d.multiplyScalar((l-len)/l*.5);P[a].p.add(d);P[b].p.sub(d)}
    for(const q of P)if(q.p.y<.2){q.p.y=.2;q.o.x+=(q.p.x-q.o.x)*.3;q.o.z+=(q.p.z-q.o.z)*.3}
  }
  c.rotation.set(0,0,0);c.position.y=0;c.scale.setScalar(1);
  c.hips.position.copy(P[0].p);c.hips.rotation.set(0,0,0);
  c.torso.quaternion.setFromUnitVectors(V(0,1,0),P[1].p.clone().sub(P[0].p).normalize());
  c.head.rotation.set(0,0,0);c.position.x=c.position.x||0;c.updateMatrixWorld(true);
  c.arms.forEach((m,i)=>solveIK(m.sh,m.el,c.torso.worldToLocal(c.localToWorld(P[3+i].p.clone())),.8,.88,V(i?1:-1,0,-1)));
  c.legs.forEach((m,i)=>solveIK(m.hip,m.knee,c.hips.worldToLocal(c.localToWorld(P[5+i].p.clone())),1,1,V(0,0,1)));
}

const flags=on=>Object.fromEntries(Object.keys(SYS).map(k=>[k,on&&$('fx-'+k).checked]));
function draw3d(s,t,p,W,H){
  if(!window.THREE){$('three').checked=false;$('msg').textContent='3D needs internet. Showing 2D.';return false}
  try{if(!R3){R3=setup3d();extras();filmSetup()}}catch(e){$('three').checked=false;$('msg').textContent='This phone cannot show 3D. Showing 2D.';return false}
  try{
    const {renderer,scene,stages}=R3,bg=s.background;
    if(!stages[bg]){const st=stages[bg]=stage(bg),ground=st.children[0];ground.material.map=noise();scene.add(st)}
    const sky=stages[bg].userData.sky??({white:0xf5f5f5,black:0x05050a,office:0xdbe4ee,home:0xffe8cc,underwater:0x0a6c8f,battlefield:0xc9b79c}[bg]??0xbde0fe);
    scene.background=new THREE.Color(sky);scene.fog.color.set(sky);stages[bg].userData.move?.(time);
    R3.orb.visible=!/white|black|office|home|underwater|classroom|hospital|restaurant|night|rainy/.test(bg);
    R3.sun.intensity=/night/.test(bg)?.5:2.2;
    const now=performance.now(),dt=clamp((now-R3.last)/1000,.001,.033);R3.last=now;
    if(renderer.domElement.width!==W||renderer.domElement.height!==H)renderer.setSize(W,H,false);
    if($('split').checked&&!recorder){
      const k=Math.round(W*$('pos').value/100);
      const before=pass(s,t,p,W,H,flags(false),'#off',dt);g.drawImage(before,0,0,k,H,0,0,k,H);
      const after=pass(s,t,p,W,H,flags(true),'#on',dt);g.drawImage(after,k,0,W-k,H,k,0,W-k,H);
      box(k-3,0,6,H,'#fff');words('BEFORE',k/2,50,30,'#d00');words('AFTER',(W+k)/2,50,30,'#080');
    }else g.drawImage(pass(s,t,p,W,H,flags(true),'#on',dt),0,0);
  }catch(e){console.error(e);$('three').checked=false;$('msg').textContent='3D error: '+e.message;return false}
  return true;
}

/* PLAYER STATE */
let scenes=[],time=0,playing=false,last=0,audio=null,recorder=null,ac=null;
const base=()=>scenes.reduce((n,s)=>n+s.duration,0);
const total=()=>audio&&isFinite(audio.duration)?audio.duration:base();
const startOf=i=>scenes.slice(0,i).reduce((n,s)=>n+s.duration,0)*total()/base();
function current(){let i=0;while(i<scenes.length-1&&time>=startOf(i+1)-.01)i++;return i}
function seek(t){time=Math.max(0,Math.min(t,total()));if(audio&&isFinite(audio.duration))audio.currentTime=Math.min(time,audio.duration);renderPlayerFrame()}
function pause(){playing=false;if(audio)audio.pause();stopPlayerLoop();renderPlayerFrame()}
async function play(){
  if(!scenes.length){$('msg').textContent='Load scenes or create a script before pressing Play.';return false}
  try{if(window.AudioContext||window.webkitAudioContext){initSound();if(ac&&ac.state==='suspended')await ac.resume()}}catch(e){console.warn('Audio context unavailable:',e)}
  beat=-1;
  if(time>=total()-.05)seek(0);
  if(audio){try{await audio.play()}catch(e){$('msg').textContent='Audio could not play. Try another MP3 or WAV.';return false}}
  last=performance.now();playing=true;renderPlayerFrame();startPlayerLoop();return true;
}
function info(){
  if(!scenes.length){$('info').textContent='No scenes yet. Paste AI scenes or create a script below.';$('list').replaceChildren();return;}
  $('info').textContent=`Total Scenes: ${scenes.length}. Total Duration: ${total().toFixed(1)} seconds${audio?' (fitted to voiceover)':''}.`;
  $('list').replaceChildren(...scenes.map(s=>{const li=document.createElement('li');li.textContent=`${s.caption} (${s.action})`;
    li.onclick=()=>openEdit(s);return li}));
}
function use(list){if(recorder)return;pause();scenes=list;selectedSceneIndex=-1;if($('edit'))$('edit').hidden=true;time=0;if(audio)audio.currentTime=0;info();store();renderPlayerFrame();$('msg').textContent='Scenes loaded. Tap Play.';
  $('list').classList.add('loading');setTimeout(()=>$('list').classList.remove('loading'),700)}
function load(text){try{use(parse(text))}catch(e){$('msg').textContent='Could not read the scenes. Ask Gemini to “show text”, then paste the full code from const scenes = [ to ];'}}
$('load').onclick=()=>load($('paste').value);
$('file').onchange=async e=>{const f=e.target.files[0];if(f)load(await f.text());e.target.value=''};

/* StickGen launcher and navigation — restored bootstrap */
$('demo').onclick=()=>use(parse(JSON.stringify([
 {duration:4,caption:'Welcome to StickGen!',character:'human_man',action:'waving',expression:'happy',background:'home',prop:'none',camera:'zoom_in'},
 {duration:4,caption:'Create a character, choose an action and build your scene.',character:'stickman',action:'pointing',expression:'happy',background:'school',prop:'book',camera:'zoom_in'},
 {duration:4,caption:'Add your voice and music, then make your video.',character:'human_woman',action:'talking',expression:'happy',background:'office',prop:'laptop',camera:'zoom_in'}
])));
function openPlayer(name,is3d){
  document.querySelector('[data-tab=play]').click();
  $('mode').textContent=is3d?'3D Stickman Workshop':name;
  $('three').checked=!!is3d;
  $('three').parentElement.hidden=true;
  $('place').parentElement.hidden=!is3d;
  const note=document.querySelector('.workshop-note');
  if(note)note.textContent=is3d?'Build a 3D scene, direct stickman characters, set the environment and record your animation.':'Build scenes, direct characters and bring your story to life.';
}
function openText(name,sample){
  document.querySelectorAll('main>section').forEach(e=>e.classList.toggle('on',e.id==='text'));
  $('th').textContent=name;$('tt').value=sample||'';
}
function showTab(id){
  document.querySelectorAll('main>section').forEach(e=>e.classList.toggle('on',e.id===id));
  document.querySelectorAll('nav [data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===id));
  document.body.classList.toggle('workspace-open',id!=='home');
  scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('nav [data-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('menu').classList.remove('open')});
const categories=[
 ['🔠','Text to Video','kin'],['✏️','2D Animation','2d'],['🧊','3D Stickman Video','3d'],
 ['💬','Quote Reel','text','Start small.\\nStay steady.\\nYou will get there.'],
 ['🎂','Birthday Video','text','Happy birthday!\\nWishing you joy\\nAnd long life'],
 ['📣','Business Advert','text','New in town!\\nQuality you can trust\\nOrder today'],
 ['🎄','Holiday Greeting','text','Season’s greetings!\\nPeace and joy to you'],
 ['📚','School Lesson','idea','How rain is formed'],
 ['😂','Comedy Skit','idea','A boy hides his report card'],
 ['📖','Story Time','idea','The tortoise who wanted to fly'],
 ['❤️','Health Tips','idea','Why you should wash your hands'],
 ['💰','Money Lesson','idea','How to save from small income'],
 ['✨','Effects Playground','effects'],['🎙️','Podcast & Cast','cast'],['💻','Code to Video','code'],['❓','How to Use StickGen','help']
];
categories.forEach(([symbol,name,type,data])=>{
 const b=document.createElement('button');b.type='button';b.innerHTML='<b>'+symbol+'</b><span>'+name+'</span>';b.setAttribute('aria-label',name);
 b.addEventListener('click',()=>{
  if(recorder)return;
  if(type==='2d'||type==='3d'){if(!scenes.length||scenes[0].textOnly)$('demo').click();openPlayer(name,type==='3d')}
  else if(type==='text')openText(name,data);
  else if(type==='kin')showTab('kinetic');
  else if(type==='effects')showTab('effects');
  else if(type==='idea'){$('idea').value=data;$('out').value='';showTab('create')}
  else showTab(type);
 });
 $('grid').appendChild(b);
});
$('play').addEventListener('focus',()=>{});
$('heart').onclick=()=>$('heart').classList.toggle('on');
$('more').onclick=e=>{e.stopPropagation();$('menu').classList.toggle('open')};
document.addEventListener('click',e=>{if(!$('menu').contains(e.target)&&e.target!==$('more'))$('menu').classList.remove('open')});
$('ink').onchange=()=>document.body.classList.toggle('ink',$('ink').checked);
$('spark').onclick=()=>{$('idea').value=['A goat that wants to be a tailor','Why NEPA takes light during football','A boy learns to save money','Lagos traffic on Monday morning'][Math.random()*4|0];$('out').value=''};
$('gen').onclick=()=>{
 const t=makePrompt();
 if(t){$('prompt-status').textContent='Prompt generated. Copy it or download the TXT file, then paste it into Gemini.';$('out').scrollIntoView({behavior:'smooth',block:'nearest'});$('out').focus()}
 else $('prompt-status').textContent='Add your video idea before generating a prompt.';
};
$('dl').onclick=()=>{const t=$('out').value.trim()||makePrompt();if(t){save(new Blob([t],{type:'text/plain;charset=utf-8'}),'stickgen-prompt.txt');$('prompt-status').textContent='Your prompt file is ready.'}};
$('copy').onclick=async()=>{
 const t=$('out').value.trim()||makePrompt();if(!t)return;
 try{await navigator.clipboard.writeText(t);$('prompt-status').textContent='Prompt copied. Paste it into Gemini.'}
 catch(e){$('out').focus();$('out').select();const ok=document.execCommand('copy');$('prompt-status').textContent=ok?'Prompt copied.':'Select the prompt and copy it manually.'}
};
$('tgo').onclick=()=>{
 const lines=$('tt').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(!lines.length){alert('Type your text first.');return}
 $('shape').value=$('ts').value;
 use(lines.map(caption=>({caption,action:'idle',expression:'happy',background:'black',prop:'none',duration:3,textOnly:true,style:+$('tc').value})));
 openPlayer('Text Video',false);play();
};
$('find').oninput=()=>[...$('list').children].forEach(li=>li.hidden=!li.textContent.toLowerCase().includes($('find').value.toLowerCase()));
$('rec').onclick=async()=>{
 if(recorder){if(recorder.state!=='inactive')recorder.stop();return}
 const canvas=$('cv');if(!window.MediaRecorder||!canvas.captureStream){$('info').textContent='This browser cannot record canvas video.';return}
 if(!scenes.length){$('info').textContent='Load or create scenes before recording.';return}
 const stream=canvas.captureStream(30);let audioStream=null;
 try{if(audio&&typeof audio.captureStream==='function')audioStream=audio.captureStream();if(audioStream)audioStream.getAudioTracks().forEach(t=>stream.addTrack(t))}catch(e){$('info').textContent='Recording video without voiceover audio: audio capture is unavailable.'}
 const type=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
 if(!type){stream.getTracks().forEach(t=>t.stop());$('info').textContent='This browser does not support a recording format StickGen can save. Try Chrome or Firefox.';return}
 const chunks=[];const r=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:5000000});
 r.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 r.onerror=()=>{$('info').textContent='The browser stopped recording because of an error.'};
 r.onstop=()=>{recorder=null;pause();stream.getTracks().forEach(t=>t.stop());$('rec').textContent='Record & Download Video';if(chunks.length){save(new Blob(chunks,{type}),'stickgen-video.'+(type.includes('mp4')?'mp4':'webm'));$('info').textContent='Your video recording is ready.'}else $('info').textContent='No video data was captured. Try recording again.'};
 if(!await play()){stream.getTracks().forEach(t=>t.stop());return}
 recorder=r;r.start(500);$('rec').textContent='Stop & Save Video';$('info').textContent='Recording… Keep this tab open until you stop and save.';
};
$('ink').dispatchEvent(new Event('change'));


/* Public bridge for the redesigned workshop shell. */
window.StickGenSetAudio = function(nextAudio){
  if(!nextAudio)return;
  if(audio&&audio!==nextAudio){try{audio.pause()}catch(e){}}
  audio=nextAudio;
  $('msg').textContent='Audio track loaded. Press Play to preview it with your scenes.';
  info();
};
window.StickGenGetTime = ()=>time;
window.StickGenGetDuration = ()=>total();
window.StickGenHasScenes = ()=>scenes.length>0;
window.StickGenLoadScenes = source=>load(source);


/* ===== Main Player runtime: preview, timeline, scene editing and local saves ===== */
const playerCanvas = $('cv');
const playerContext = playerCanvas ? playerCanvas.getContext('2d') : null;
let playerFrameId = 0;
let selectedSceneIndex = -1;
if (playerContext) {
  // draw3d() composites its WebGL frame into this 2D recording canvas.
  window.g = playerContext;
  window.box = (x,y,w,h,color) => { playerContext.fillStyle=color; playerContext.fillRect(x,y,w,h); };
  window.words = (value,x,y,size,color) => {
    playerContext.fillStyle=color; playerContext.font='700 '+size+'px sans-serif';
    playerContext.textAlign='center'; playerContext.fillText(value,x,y);
  };
}

function store(){
  try{localStorage.setItem('stickgen-scenes-v1',JSON.stringify(scenes));}
  catch(error){console.warn('Could not save this project locally:',error)}
}

function fillSelect(id,values,placeholder){
  const select=$(id);if(!select)return;
  const currentValue=select.value;
  select.replaceChildren();
  if(placeholder){const opt=document.createElement('option');opt.value='';opt.textContent=placeholder;select.appendChild(opt)}
  values.forEach(value=>{const opt=document.createElement('option');opt.value=value;opt.textContent=value;select.appendChild(opt)});
  if(values.includes(currentValue))select.value=currentValue;
}

function openEdit(scene){
  selectedSceneIndex=scenes.indexOf(scene);
  if(selectedSceneIndex<0)return;
  fillSelect('ea',ACT);fillSelect('eb',BG);fillSelect('epr',PROP);
  $('ec').value=scene.caption||'';
  $('ea').value=scene.action||'idle';
  $('eb').value=scene.background||'white';
  $('epr').value=scene.prop||'none';
  $('ed').value=scene.duration||4;
  $('edit').hidden=false;
  $('edit').scrollIntoView({behavior:'smooth',block:'nearest'});
}

function saveSceneEdit(){
  const scene=scenes[selectedSceneIndex];if(!scene)return;
  scene.caption=$('ec').value.trim()||'Untitled scene';
  scene.action=$('ea').value;
  scene.background=$('eb').value;
  scene.prop=$('epr').value;
  scene.duration=Math.max(1,Math.min(60,Number($('ed').value)||4));
  info();store();renderPlayerFrame();
  $('msg').textContent='Scene changes saved.';
}

function renderPlayerFrame(){
  const canvas=playerCanvas,ctx=playerContext;
  if(!canvas||!ctx)return;
  const W=canvas.width,H=canvas.height;
  ctx.clearRect(0,0,W,H);
  if(!scenes.length){
    const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#18283a');bg.addColorStop(1,'#080d16');
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#d7e2ef';ctx.textAlign='center';ctx.font='700 '+Math.max(22,W*.026)+'px sans-serif';ctx.fillText('Your video preview',W/2,H*.47);
    ctx.fillStyle='#93a4b9';ctx.font=Math.max(13,W*.012)+'px sans-serif';ctx.fillText('Load AI scenes or write a script to begin.',W/2,H*.54);
    updatePlayerProgress();return;
  }
  const index=current(),scene=scenes[index],start=startOf(index);
  const sceneDuration=Math.max(.01,startOf(index+1)-start);
  const localTime=Math.max(0,time-start),progress=Math.max(0,Math.min(1,localTime/sceneDuration));
  const renderScene={...scene};
  if($('tryact')&&$('tryact').value)renderScene.action=$('tryact').value;
  if($('place')&&$('place').value)renderScene.background=$('place').value;
  if($('tryprop')&&$('tryprop').value)renderScene.prop=$('tryprop').value;
  let used3d=false;
  const vehicleProps=['car','bus','danfo_bus','keke','okada','bicycle','truck','airplane','boat','train'];
  const useIllustratedScene=!!scene.animalType&&scene.animalType!=='none'||vehicleProps.includes(scene.prop);
  if(!useIllustratedScene&&!scene.textOnly&&$('three')&&$('three').checked&&window.THREE){
    try{used3d=draw3d(renderScene,localTime,progress,W,H)!==false}catch(error){console.warn('3D preview fell back to 2D:',error);$('three').checked=false}
  }
  if(!used3d)drawPlayer2d(ctx,renderScene,localTime,progress,W,H);
  updatePlayerProgress();
  if($('cap'))$('cap').textContent='';
  if($('fps'))$('fps').textContent=$('three')&&$('three').checked?'3D PREVIEW':'2D PREVIEW';
}

function drawPlayer2d(ctx,scene,t,progress,W,H){
  const palettes={
    white:['#edf4f8','#d2e0e8','#91a9b7','#334155'],
    black:['#101827','#1c2a3b','#30435a','#f8fafc'],
    office:['#c9d7df','#edf1e7','#9db0b5','#334155'],
    home:['#f5d7b6','#f6e6cc','#c88c65','#573c34'],
    school:['#d4e4f4','#f0eee3','#93a8bb','#26364b'],
    street:['#b9d4df','#e5d7be','#718a8c','#27394a'],
    nature:['#b8d5be','#e5e4bf','#71977b','#244c3b'],
    night:['#101c3b','#17284d','#273b6a','#f8f6e8'],
    battlefield:['#c6b49b','#dfd0b9','#8a7a6a','#36302a'],
    underwater:['#07556f','#0a7890','#1c9cab','#e5fbff']
  };
  const background=String(scene.background||'white').split('-')[0];
  const palette=palettes[background]||palettes.white;
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,palette[0]);sky.addColorStop(.72,palette[1]);sky.addColorStop(1,palette[2]);
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  if(background!=='black'&&background!=='night'&&background!=='underwater'){
    ctx.fillStyle='#fff3c4';ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(W*.82,H*.2,Math.min(W,H)*.065,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  }
  // Soft distant shapes give the stage a little depth without external assets.
  ctx.fillStyle=palette[2];ctx.globalAlpha=.36;
  ctx.beginPath();ctx.moveTo(0,H*.68);ctx.quadraticCurveTo(W*.22,H*.46,W*.47,H*.68);ctx.quadraticCurveTo(W*.74,H*.49,W,H*.66);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle=palette[3];ctx.globalAlpha=.22;ctx.fillRect(0,H*.83,W,H*.17);ctx.globalAlpha=1;

  if(scene.textOnly){
    const textPalettes=[
      ['#101827','#f7f2e8','#f0a36f'],['#072c43','#e9faff','#67d4e4'],
      ['#123b2b','#f1ffe8','#a9e58b'],['#0b1025','#fff6d8','#f5c96c']
    ];
    const scheme=textPalettes[Math.max(0,Math.min(3,Number(scene.style)||0))];
    ctx.fillStyle=scheme[0];ctx.fillRect(0,0,W,H);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=scheme[2];
    ctx.font='700 '+Math.round(Math.min(W*.13,H*.075))+'px sans-serif';
    ctx.fillText('✦',W*.5,H*.25);
    const words=String(scene.caption||'').split(/\s+/),lines=[];let line='';
    ctx.font='800 '+Math.round(Math.min(W*.09,H*.07))+'px sans-serif';
    const max=W*.78;
    words.forEach(word=>{const test=line?line+' '+word:word;if(ctx.measureText(test).width>max&&line){lines.push(line);line=word}else line=test});
    if(line)lines.push(line);
    const lineHeight=Math.min(W*.11,H*.09);
    const totalHeight=lines.length*lineHeight;
    ctx.fillStyle=scheme[1];
    lines.forEach((value,i)=>ctx.fillText(value,W/2,H*.53-totalHeight/2+i*lineHeight));
    ctx.fillStyle=scheme[2];ctx.fillRect(W*.36,H*.74,W*.28,Math.max(3,H*.006));
    ctx.textBaseline='alphabetic';return;
  }

  const vehicleTypes=['car','bus','danfo_bus','keke','okada','bicycle','truck','airplane','boat','train'];
  if(vehicleTypes.includes(scene.prop)){
    drawStickVehicle(ctx,scene.prop,W,H,t,scene.action);
    drawPlayerCaption(ctx,scene.caption,W,H,palette[3],'#ffffff');
    return;
  }
  if(scene.animalType&&scene.animalType!=='none'){
    drawStickAnimal(ctx,scene.animalType,W,H,t,scene.action);
    drawPlayerCaption(ctx,scene.caption,W,H,palette[3],'#ffffff');
    return;
  }

  const scale=Math.min(W/1280,H/720);
  const x=W*(.5+Math.sin(t*.8)*.035),ground=H*.82,bob=(scene.action==='walking'||scene.action==='running')?Math.abs(Math.sin(t*(scene.action==='running'?10:6)))*H*.012:0;
  const unit=Math.min(W,H)*.001;
  const head=Math.min(W,H)*.075;
  const bodyLen=Math.min(W,H)*.19;
  const bodyTop=ground-bodyLen-bob,headY=bodyTop-head*.85;
  const dark='#202b39',skin='#e6b98f',shirt=scene.character==='robot'?'#8397ad':scene.character==='goat'?'#e8e2d6':'#6b8b70';
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  // Legs
  const stride=Math.sin(t*(scene.action==='running'?12:6))*head*.48;
  ctx.strokeStyle=dark;ctx.lineWidth=head*.18;
  ctx.beginPath();ctx.moveTo(x,ground-bodyLen*.28);ctx.lineTo(x-head*.18+stride,ground);ctx.moveTo(x+head*.18,ground-bodyLen*.28);ctx.lineTo(x+head*.2-stride,ground);ctx.stroke();
  // Arms follow the selected action.
  let armA=-.38,armB=.38;
  if(scene.action==='waving')armB=-1.9+Math.sin(t*7)*.18;
  if(scene.action==='pointing')armB=-1.15;
  if(scene.action==='thinking')armB=-1.75;
  if(scene.action==='happy')armA=-1.15,armB=1.15;
  if(scene.action==='sad')armA=.65,armB=-.65;
  if(scene.action==='angry')armA=-.9,armB=.9;
  if(scene.action==='sitting')armA=.2,armB=-.2;
  if(scene.action==='talking')armB=-.8+Math.sin(t*5)*.2;
  const shoulderY=bodyTop+bodyLen*.25,armLen=head*1.65;
  const drawArm=(angle,side)=>{
    const sx=x+side*head*.32,sy=shoulderY;
    const ex=sx+Math.sin(angle)*armLen,ey=sy+Math.cos(angle)*armLen;
    ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();
  };
  ctx.strokeStyle=dark;ctx.lineWidth=head*.14;drawArm(armA,-1);drawArm(armB,1);
  // Body and head
  ctx.fillStyle=shirt;roundRect(ctx,x-head*.35,bodyTop,head*.7,bodyLen,head*.18);
  ctx.fillStyle=skin;ctx.beginPath();ctx.arc(x,headY,head*.58,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=dark;ctx.lineWidth=Math.max(2,head*.07);ctx.stroke();
  ctx.fillStyle=dark;ctx.beginPath();ctx.arc(x-head*.2,headY-head*.02,head*.045,0,Math.PI*2);ctx.arc(x+head*.2,headY-head*.02,head*.045,0,Math.PI*2);ctx.fill();
  if(scene.action==='happy'){ctx.strokeStyle=dark;ctx.lineWidth=head*.05;ctx.beginPath();ctx.arc(x,headY+head*.08,head*.18,.1,Math.PI-.1);ctx.stroke()}
  else if(scene.action==='surprised'){ctx.beginPath();ctx.arc(x,headY+head*.15,head*.09,0,Math.PI*2);ctx.fill()}
  else{ctx.strokeStyle=dark;ctx.lineWidth=head*.045;ctx.beginPath();ctx.moveTo(x-head*.1,headY+head*.18);ctx.lineTo(x+head*.1,headY+head*.18);ctx.stroke()}
  // A restrained prop cue beside the character.
  const prop=PROPS[scene.prop||'none'];if(prop&&prop.e&&scene.prop!=='none'){
    ctx.font=Math.round(head*.9)+'px sans-serif';ctx.textAlign='center';ctx.fillText(prop.e,x+head*1.2,bodyTop+bodyLen*.45);
  }
  ctx.restore();
  drawPlayerCaption(ctx,scene.caption,W,H,palette[3],'#ffffff');
}

function drawStickAnimal(ctx,species,W,H,t,action){
  const unit=Math.min(W,H)/720,ground=H*.79,cx=W*.5,ink='#172333',line=Math.max(3,5*unit);
  const bodyW=190*unit,bodyH=86*unit,gait=(action==='walking'||action==='running')?Math.sin(t*(action==='running'?12:6)):0;
  const stride=gait*34*unit,headR=species==='elephant'?48*unit:species==='horse'?39*unit:35*unit;
  ctx.save();ctx.translate(cx,ground);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.fillStyle='#f4f0e7';ctx.lineWidth=line;
  const lineTo=(x1,y1,x2,y2,w=line)=>{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
  const oval=(x,y,rx,ry)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.stroke()};
  const headX=species==='bird'||species==='duck'?75*unit:bodyW*.62,headY=-bodyH*.82;
  if(species==='snake'||species==='fish'){
    ctx.beginPath();ctx.moveTo(-210*unit,-30*unit);ctx.bezierCurveTo(-130*unit,-95*unit,-20*unit,35*unit,90*unit,-30*unit);ctx.bezierCurveTo(150*unit,-65*unit,190*unit,-50*unit,210*unit,-38*unit);ctx.stroke();
    if(species==='fish'){ctx.beginPath();ctx.moveTo(-205*unit,-30*unit);ctx.lineTo(-250*unit,-75*unit);ctx.lineTo(-250*unit,15*unit);ctx.closePath();ctx.stroke()}
    else{ctx.beginPath();ctx.arc(205*unit,-45*unit,30*unit,-1.2,1.2);ctx.stroke()}
    ctx.beginPath();ctx.arc(220*unit,-47*unit,4*unit,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
  }else if(species==='bird'||species==='duck'){
    oval(0,-55*unit,55*unit,75*unit);
    lineTo(-15*unit,-95*unit,-25*unit,-155*unit);lineTo(-25*unit,-155*unit,-5*unit,-130*unit);
    lineTo(15*unit,-95*unit,25*unit,-155*unit);lineTo(25*unit,-155*unit,5*unit,-130*unit);
    ctx.beginPath();ctx.moveTo(45*unit,-80*unit);ctx.lineTo(105*unit,-62*unit);ctx.lineTo(45*unit,-48*unit);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-15*unit,-45*unit);ctx.quadraticCurveTo(25*unit,-95*unit,50*unit,-40*unit);ctx.stroke();
    lineTo(-18*unit,5*unit,-20*unit,45*unit);lineTo(20*unit,5*unit,25*unit,45*unit);
    lineTo(-35*unit,45*unit,-5*unit,45*unit);lineTo(10*unit,45*unit,40*unit,45*unit);
  }else{
    oval(0,-bodyH*.52,bodyW,bodyH*.58);
    [-.62,-.28,.34,.68].forEach((v,i)=>{const lx=v*bodyW,swing=(i%2?1:-1)*stride;lineTo(lx,-bodyH*.25,lx+swing*.35,-55*unit);lineTo(lx+swing*.35,-55*unit,lx+swing,-4*unit);lineTo(lx+swing,-4*unit,lx+swing+17*unit,0,line*.85)});
    oval(headX,headY,headR,headR*.88);
    if(['dog','lion','cow','sheep','goat'].includes(species)){
      const droop=species==='dog'||species==='cow'||species==='sheep';
      [-1,1].forEach(side=>{ctx.beginPath();ctx.moveTo(headX+side*headR*.55,headY-headR*.35);ctx.quadraticCurveTo(headX+side*headR*(droop?1.45:1.2),headY-headR*(droop?.65:1.1),headX+side*headR*.9,headY+headR*.25);ctx.stroke()});
    }
    if(['cat','horse','rabbit'].includes(species)){
      [-1,1].forEach(side=>{ctx.beginPath();ctx.moveTo(headX+side*headR*.35,headY-headR*.5);ctx.lineTo(headX+side*headR*.7,headY-headR*(species==='rabbit'?1.8:1.3));ctx.lineTo(headX+side*headR*.95,headY-headR*.25);ctx.stroke()});
    }
    if(species==='elephant'){
      ctx.beginPath();ctx.moveTo(headX+headR*.55,headY+headR*.1);ctx.quadraticCurveTo(headX+headR*1.6,headY+headR*1.2,headX+headR*.8,headY+headR*1.7);ctx.stroke();
      oval(headX-headR*.75,headY,headR*.65,headR*.9);
    }else if(species==='horse'){
      lineTo(headX+headR*.35,headY+headR*.2,headX+headR*1.15,headY+headR*.48);
      ctx.beginPath();ctx.moveTo(headX-headR*.2,headY-headR*.7);ctx.quadraticCurveTo(headX-headR*.8,headY-headR*1.4,headX-headR,headY-headR*.3);ctx.stroke();
    }else if(species==='lion'){
      ctx.beginPath();ctx.arc(headX,headY,headR*1.35,0,Math.PI*2);ctx.stroke();
    }else if(species==='goat'||species==='cow'){
      [-1,1].forEach(side=>{ctx.beginPath();ctx.moveTo(headX+side*headR*.3,headY-headR*.65);ctx.quadraticCurveTo(headX+side*headR*.7,headY-headR*1.8,headX+side*headR*.95,headY-headR*1.25);ctx.stroke()});
    }else if(species==='rabbit'){
      lineTo(headX+headR*.15,headY-headR*.7,headX+headR*.25,headY-headR*2.2);
    }
    const muzzleX=headX+headR*.62;lineTo(muzzleX,headY+headR*.18,muzzleX+headR*.45,headY+headR*.35);
    ctx.beginPath();ctx.arc(headX+headR*.28,headY-headR*.08,Math.max(2,3*unit),0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
    ctx.beginPath();ctx.moveTo(-bodyW*.95,-bodyH*.55);
    if(species==='horse'||species==='lion')ctx.quadraticCurveTo(-bodyW*1.2,-bodyH*1.1,-bodyW*1.35,-bodyH*.2);
    else if(species==='cow'||species==='goat')ctx.quadraticCurveTo(-bodyW*1.15,-bodyH*.2,-bodyW*1.22,bodyH*.35);
    else ctx.quadraticCurveTo(-bodyW*1.25,-bodyH*.95,-bodyW*1.4,-bodyH*.45);
    ctx.stroke();
    if(species==='lion')lineTo(-bodyW*1.35,-bodyH*.2,-bodyW*1.5,-bodyH*.05,line*2);
  }
  ctx.restore();
}

function drawStickVehicle(ctx,type,W,H,t,action){
  const unit=Math.min(W,H)/720,cx=W*.5,base=H*.8,ink='#172333',stroke=Math.max(3,5*unit);
  const wheel=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();ctx.beginPath();ctx.arc(x,y,r*.43,0,Math.PI*2);ctx.fillStyle='#dce6ed';ctx.fill()};
  ctx.save();ctx.translate(cx,base);ctx.strokeStyle=ink;ctx.fillStyle='#d9e5eb';ctx.lineWidth=stroke;ctx.lineJoin='round';ctx.lineCap='round';
  if(type==='airplane'){
    ctx.beginPath();ctx.moveTo(-250*unit,0);ctx.lineTo(235*unit,0);ctx.lineTo(270*unit,-18*unit);ctx.lineTo(235*unit,-32*unit);ctx.lineTo(-250*unit,-32*unit);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-20*unit,-20*unit);ctx.lineTo(60*unit,-115*unit);ctx.lineTo(100*unit,-115*unit);ctx.lineTo(65*unit,-20*unit);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-20*unit,-20*unit);ctx.lineTo(60*unit,60*unit);ctx.lineTo(100*unit,60*unit);ctx.lineTo(65*unit,-20*unit);ctx.stroke();
  }else if(type==='boat'){
    ctx.beginPath();ctx.moveTo(-260*unit,-30*unit);ctx.lineTo(260*unit,-30*unit);ctx.lineTo(180*unit,55*unit);ctx.lineTo(-180*unit,55*unit);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,-35*unit);ctx.lineTo(0,-240*unit);ctx.lineTo(140*unit,-40*unit);ctx.closePath();ctx.stroke();
  }else if(type==='bicycle'||type==='okada'){
    const radius=type==='bicycle'?65:58;wheel(-150*unit,0,radius*unit);wheel(150*unit,0,radius*unit);
    ctx.beginPath();ctx.moveTo(-150*unit,0);ctx.lineTo(-40*unit,-120*unit);ctx.lineTo(150*unit,0);ctx.lineTo(35*unit,0);ctx.lineTo(-150*unit,0);ctx.stroke();
    if(type==='okada'){ctx.beginPath();ctx.moveTo(-40*unit,-120*unit);ctx.lineTo(40*unit,-145*unit);ctx.lineTo(105*unit,-125*unit);ctx.stroke()}
    ctx.beginPath();ctx.arc(-5*unit,-210*unit,28*unit,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-5*unit,-180*unit);ctx.lineTo(-35*unit,-105*unit);ctx.lineTo(55*unit,-125*unit);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-35*unit,-105*unit);ctx.lineTo(-95*unit,-40*unit);ctx.moveTo(-35*unit,-105*unit);ctx.lineTo(60*unit,-95*unit);ctx.stroke();
  }else{
    const w=type==='bus'||type==='danfo_bus'?650:type==='truck'?680:type==='keke'?390:520;
    const h=type==='bus'||type==='danfo_bus'?205:type==='truck'?175:type==='keke'?160:165;
    ctx.beginPath();ctx.roundRect(-w/2*unit,-h*unit,w*unit,h*unit,20*unit);ctx.fill();ctx.stroke();
    if(type!=='truck'){
      ctx.beginPath();ctx.moveTo(-w*.22*unit,-h*unit);ctx.lineTo(-w*.1*unit,(-h-95)*unit);ctx.lineTo(w*.28*unit,(-h-95)*unit);ctx.lineTo(w*.38*unit,-h*unit);ctx.closePath();ctx.fillStyle='#9ec5d8';ctx.fill();ctx.stroke();
    }
    if(type==='bus'||type==='danfo_bus')for(let j=0;j<4;j++)ctx.strokeRect((-w*.38+j*w*.18)*unit,-h*.82*unit,w*.13*unit,h*.42*unit);
    wheel(-w*.3*unit,0,39*unit);wheel(w*.3*unit,0,39*unit);
    const dx=type==='truck'?w*.28*unit:w*.18*unit;
    ctx.beginPath();ctx.arc(dx,-(h+42)*unit,24*unit,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(dx,-(h+18)*unit);ctx.lineTo(dx,-h*.55*unit);ctx.lineTo(dx-28*unit,-h*.3*unit);ctx.stroke();
    ctx.beginPath();ctx.arc(dx-34*unit,-h*.27*unit,20*unit,Math.PI,Math.PI*2);ctx.stroke();
  }
  ctx.restore();
}

function roundRect(ctx,x,y,w,h,r){
  if(ctx.roundRect){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
  else{ctx.fillRect(x,y,w,h)}
}
function drawPlayerCaption(ctx,text,W,H,dark,light){
  if(!text)return;
  const top=H*.79,gradient=ctx.createLinearGradient(0,top,0,H);
  gradient.addColorStop(0,'#06101b00');gradient.addColorStop(.28,'#06101bbd');gradient.addColorStop(1,'#06101bf2');
  ctx.fillStyle=gradient;ctx.fillRect(0,top,W,H-top);
  ctx.fillStyle=light;ctx.font='700 '+Math.max(18,Math.min(W*.032,34))+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const words=String(text).split(/\s+/),lines=[];let line='';
  words.forEach(word=>{const next=line?line+' '+word:word;if(ctx.measureText(next).width>W*.82&&line){lines.push(line);line=word}else line=next});
  if(line)lines.push(line);
  const maxLines=Math.min(lines.length,3),slice=lines.slice(0,maxLines),lineHeight=Math.max(22,H*.045),y=H-lineHeight*slice.length*.55;
  slice.forEach((value,i)=>ctx.fillText(value,W/2,y+i*lineHeight));
  ctx.textBaseline='alphabetic';
}

function updatePlayerProgress(){
  const duration=total()||0,progress=duration?Math.min(1,time/duration):0;
  if($('bar'))$('bar').value=progress;
  if($('bar'))$('bar').max=1;
}

function stopPlayerLoop(){
  if(playerFrameId){cancelAnimationFrame(playerFrameId);playerFrameId=0}
}
function startPlayerLoop(){
  if(playerFrameId)return;
  playerFrameId=requestAnimationFrame(playerTick);
}
function playerTick(now){
  playerFrameId=0;
  if(!playing)return;
  const dt=Math.min(.08,Math.max(.001,(now-last)/1000));last=now;
  if(audio&&!audio.paused)time=audio.currentTime;
  else time=Math.min(total(),time+dt);
  if(time>=total()-.01){
    if($('loop')&&$('loop').checked){time=0;if(audio){audio.currentTime=0;audio.play().catch(()=>{})}}
    else{time=total();pause();return}
  }
  const sceneIndex=current(),scene=scenes[sceneIndex];
  if(scene&&$('snd')&&$('snd').checked){try{sounds(scene,sceneIndex,time)}catch(error){}}
  renderPlayerFrame();
  playerFrameId=requestAnimationFrame(playerTick);
}

function resize(){
  const portrait=$('shape')&&$('shape').value==='9:16';
  setPlayerOrientation(portrait);
}
function setPlayerOrientation(portrait){
  if(!playerCanvas)return;
  const width=portrait?720:1280,height=portrait?1280:720;
  if(playerCanvas.width!==width||playerCanvas.height!==height){playerCanvas.width=width;playerCanvas.height=height;renderPlayerFrame()}
  if($('sg-preview-format'))$('sg-preview-format').textContent=portrait?'9:16 · PORTRAIT':'16:9 · LANDSCAPE';
}
window.StickGenSetOrientation=setPlayerOrientation;

function wirePlayerControls(){
  const oldProgress=$('bar');
  if(oldProgress&&oldProgress.tagName==='PROGRESS'){
    const slider=document.createElement('input');slider.type='range';slider.id='bar';slider.min='0';slider.max='1';slider.step='0.001';slider.value='0';slider.setAttribute('aria-label','Seek through video');
    oldProgress.replaceWith(slider);
  }
  fillSelect('tryprop',PROP,'Each scene’s own prop');
  fillSelect('tryact',ACT,'Each scene’s own action');
  fillSelect('place',BG,'Each scene’s own place');
  ['tryprop','tryact','place','three','split','pos'].forEach(id=>{
    const el=$(id);if(el)el.addEventListener('change',renderPlayerFrame);
  });
  ['pp'].forEach(id=>$(id).addEventListener('click',()=>play()));
  $('pause').addEventListener('click',pause);
  $('restart').addEventListener('click',()=>{seek(0);play()});
  $('prev').addEventListener('click',()=>{const i=current();seek(startOf(Math.max(0,i-1)))});
  $('next').addEventListener('click',()=>{const i=current();seek(startOf(Math.min(scenes.length-1,i+1)))});
  $('bar').addEventListener('input',()=>seek(Number($('bar').value)*total()));
  $('shape').addEventListener('change',resize);
  $('esave').addEventListener('click',saveSceneEdit);
  $('ecopy').addEventListener('click',()=>{
    if(selectedSceneIndex<0)return;
    const copy={...scenes[selectedSceneIndex]};scenes.splice(selectedSceneIndex+1,0,copy);
    info();store();openEdit(copy);renderPlayerFrame();
  });
  $('eup').addEventListener('click',()=>{
    if(selectedSceneIndex<=0)return;
    const [scene]=scenes.splice(selectedSceneIndex,1);scenes.splice(selectedSceneIndex-1,0,scene);
    info();store();openEdit(scene);renderPlayerFrame();
  });
  $('edel').addEventListener('click',()=>{
    if(selectedSceneIndex<0)return;
    scenes.splice(selectedSceneIndex,1);selectedSceneIndex=-1;$('edit').hidden=true;
    if(scenes.length)time=Math.min(time,total());else time=0;
    info();store();renderPlayerFrame();
  });
  if(playerCanvas){resize();renderPlayerFrame()}
}
wirePlayerControls();
try{
  const saved=localStorage.getItem('stickgen-scenes-v1');
  if(saved){const data=JSON.parse(saved);if(Array.isArray(data)&&data.length){scenes=parse(JSON.stringify(data));info();renderPlayerFrame();$('msg').textContent='Your last local project is ready.'}}
}catch(error){console.warn('Could not restore local project:',error)}
