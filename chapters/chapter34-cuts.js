/* Visual-only storyboard. The approved 275 lines remain in chapter34.js.
   Entries are [first dialogue line (0-based), sheet, tile (TL/TR/BL/BR), optional camera].
   $ substitutes hina/sora. Each beat uses a distinct composed illustration. */
const cuts34 = {
 3:{
 0:[[0,'03open-$',0],[3,'03open-$',1],[6,'03open-$',2],[8,'03open-$',3]],
 1:[[0,'03sky',0],[2,'03sky',1],[4,'03sky',2]],
 2:[[0,'03sky',3],[4,'03sky',3,'reaction'],[7,'03flight',0],[9,'03flight',1]],
 4:[[0,'03flight',2],[2,'03flight',3]],
 5:[[0,'03thorn',0],[2,'03thorn',1],[4,'03thorn',2]],
 7:[[0,'03thorn',3],[2,'03thorn',3,'reaction']],
 8:[[0,'03water',0],[1,'03water',1],[3,'03water',2],[6,'03water',1,'detail']],
 10:[[0,'03water',3],[2,'03water',3,'reaction']],
 11:[[0,'03wing',0],[2,'03wing',0,'detail'],[4,'03wing',1],[6,'03wing',2]],
 13:[[0,'03wing',3],[3,'03sky',2]],
 14:[[0,'03doubt-$',0],[4,'03doubt-$',1],[9,'03doubt-$',2],[14,'03doubt-$',3]],
 15:[[0,'03shiro-$',0],[2,'03shiro-$',1],[3,'03shiro-$',2],[8,'03shiro-$',3]],
 17:[[0,'03shiro2',0],[2,'03shiro2',1],[4,'03shiro2',2]],
 20:[[0,'03shiro2',3],[2,'03resolve-$',0],[4,'03resolve-$',1]],
 21:[[0,'03resolve-$',1,'detail']],
 23:[[0,'03resolve-$',2],[2,'03resolve-$',2,'reaction']],
 25:[[0,'03resolve-$',3],[3,'03flight',3]],
 26:[[0,'03echo',0],[2,'03echo',1],[5,'03echo',2],[8,'03echo',2,'reaction'],[12,'03echo',3],[16,'03echo',3,'detail']]
 },
 4:{
 0:[[0,'04entrance',0],[4,'04entrance',0,'detail'],[6,'04entrance',1],[8,'04entrance',2],[11,'04entrance',3]],
 1:[[0,'04stairs',0],[1,'04stairs',1],[7,'04stairs',2]],
 2:[[0,'04stairs',3],[3,'04cloud',0],[7,'04cloud',1]],
 3:[[0,'04cloud',1],[4,'04cloud',2]],
 5:[[0,'04cloud',3],[4,'04cloud',3,'reaction']],
 6:[[0,'04lantern',0],[3,'04lantern',1],[6,'04lantern',1,'detail'],[8,'34fix',2]],
 8:[[0,'34fix',3]],
 9:[[0,'04lion',0],[4,'04lion',1],[7,'04lion',3],[11,'04lion',2]],
 11:[[0,'04courage-$',0]],
 13:[[0,'04lion',3],[2,'04rin',0],[5,'04rin',1],[7,'04rin',2],[10,'04courage-$',2],[12,'04rin',3]],
 14:[[0,'04drum',0],[3,'04drum',1]],
 16:[[0,'04drum',2],[2,'04drum',2,'reaction']],
 17:[[0,'04drum',3],[3,'04home',0],[5,'04home',0,'reaction']],
 18:[[0,'04home',1]],
 19:[[0,'04home',2],[1,'04home',2,'detail']],
 20:[[0,'04home',3],[2,'04guard',0],[4,'04guard',1]],
 22:[[0,'04guard',2],[2,'04guard',3],[7,'04guard',3,'detail']]
 }
};
const eventCuts34={
 3:{flight:['03flight',1],thorn:['03thorn',2],water:['03water',2],wing:['03wing',2],shiroFront:['03shiro-$',3],shiroRing:['03shiro2',2],shiroBlast:['03shiro2',3],blueFinish:['03resolve-$',1]},
 4:{cloud:['04cloud',2],lantern:['34fix',2],lion:['04lion',2],lionFinish:['04courage-$',1],rhythm:['04drum',1],arrows:['04guard',0]}
};
