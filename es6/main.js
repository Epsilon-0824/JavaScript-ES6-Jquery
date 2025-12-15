//import 1
import {sayHi, sayBye} from './say.js';

//import 2
import * as say from './say.js'

//import 3
import { sayHi as sh, sayBye as sb } from './say.js';

sayHi('Epsilon1')
sayBye('Epsilon1')

say.sayHi('Epsilon2')
say.sayBye('Epsilon2')

sh('Epsilon3')
sb('Epsilon3')

//import class
import User from './user.js'

const obj = new User('Epsilon')
obj.sayHi()