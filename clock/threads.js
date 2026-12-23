// BeigeBoard, all threads. A thread is a block: "# id kind who [flags]", titles, first posts, then one line per answer. "|" separates variants.
//   k:text    kev99 may say this (letters in posts.js). "!" in front: always. "+" in front: only if the line before it was said, too
//   > text = b:reply = k:reply    what the player can answer (friendly, cocky, nonsense), and who says what to exactly that
//   ? a|b|c    a vote
//   {name}    something from the game, filled in by forum.js. {a name} puts a or an in front, {NAME} is in capitals
// Flags: when=fri only on that day, at that time or in that season. storm or if=board:toast only for that one. x=name is who the troll is. @box0 is a present
// Nobody writes "nobody" by accident here. There is a member with that name.
export default String.raw`
# sw1 swap b
It has a new board|New board in the beige case|{A board} moved in
The {old} is out. {A board} is in. I stood up when I heard.|{A board}. In beige. I have changed my wallpaper, and also my wallpaper.
k:bro thats swap number {n}. i have had ONE pc|{n} boards. i still have my first sock
t:Actually, the old one was fine.|Actually, a board is only good after ten years.
D:CONGRATULATIONS ON THE BOARD. I AM NOT YELLING.|WHAT A LOVELY BOARD. SORRY ABOUT THE LETTERS.
f:how many fan headers. take your time. i can wait|is it a windy board. it looks windy
a:Please return the old board with form 9. Regards, Karen|The {old} is still on my list as furniture. Regards, Karen
n:it is a nice fit|new places smell like screws for a while
> Thank you. It was time. = b:You did it gently. We noticed. = D:SO POLITE.
> I go through boards like socks. = k:i have had the same socks since lab four = a:Socks are not deductible. Regards, Karen
> The board picked me. I was just standing there. = m:That is also how I got the cafe. - Lim = k:thats how i got my dog

# sw2 swap t
Swap number {n} is not possible|Something is wrong with user's numbers
Actually, a case survives eleven swaps. Then the screws give up. This is number {n}. Who is lying, the case or user?|I did the math on paper. {n} swaps, one case. The case should be dust by now.
!n:same case. same screws|the screws are fine. i asked them
k:ted it has been 5 minutes since u were wrong. new record|ted u said the same thing about the moon
b:Beige does not give up.|You cannot do beige math on white paper.
d:i sell screws. for the doubters|used screws, 2 for 1. some of them are nails
+a:Those are my screws. Regards, Karen
> Happy to show you the screws, Ted. = t:Actually, I would like that. = k:he wants to see the screws
> Maybe your paper is broken. = t:I have checked the paper. The paper is fine. = D:MAYBE IT WAS JUST A LONG DAY FOR THE PAPER.
> The screws left in 1997. It is held together by manners. = b:That is the most beautiful thing I have read here. = m:Same as my cafe. - Lim

# sw3 swap k
SWAPPED IT AGAIN|another one|rip {old}
bro swaps boards like my mom swaps channels. its {a board} now. number {n}|it was {a old} for like {up}. now its {a board}. rip
f:fresh board fresh air!!|the best part is when you lift the old one out and everything goes whoosh
b:{up}. Some of my candles last longer.|I had just learned its name.
D:I SAID GOODBYE TO THE {old}. FROM HERE. OUT LOUD.|DOES THE OLD BOARD KNOW IT WAS NOT PERSONAL
n:it knows|i told it that it was a good board
d:where do the old ones go. asking for my van|if somebody finds {a old} in my van i dont know how it got there
+a:Dale. Regards, Karen
> It was a good board. It lives on a farm now. = k:my parents said that about my hamster = d:the farm is my van
> Keep up, Kevin. = k:nobody calls me kevin = n:kevin
> Swap is my middle name. It is very inconvenient. = a:It is also on your form. Regards, Karen

# sw4 swap a
Regarding the {old}|Board return, second notice
According to my records user has swapped {n} boards and returned zero. Please advise. Regards, Karen|The {old} was company property. So is this sentence. Regards, Karen
!k:karen nobody returns boards|karen nobody reads ur forms
+!n:i do. form 9 is my favorite|i returned one once. with a note
d:if a board falls off a truck into a van its a van board now. thats the law
t:Actually, that is not the law.|Actually, the law is 14 pages and none of them mentions a van.
m:In my cafe people return only bowls. - Lim
D:I CAN RETURN SOMETHING IF IT HELPS. I HAVE A LAMP.
> I will fill in the form tonight. = a:I have waited eleven years for that sentence. Regards, Karen = k:teachers pet
> You get it back when it has cooled down. = a:Noted. Under threats. Regards, Karen
> I ate it. = a:There is a form for that. Regards, Karen = f:was it crunchy

# sw5 swap d
for sale: {old}, barely melted|{old} 4 sale, smells ok
used for {up} by one careful owner. ok by one owner. its still warm so its basically new|comes with all its corners. no returns. no questions. bring a bag
a:Dale, that is not yours. Regards, Karen
+d:define yours
k:is that the one user just took out|bro i can see users sticker on it in the photo
+d:thats a different sticker
t:Actually, that is a picture of a toaster.|Actually, I would pay two dollars for the capacitors.
+d:sold
b:Is it beige?
+d:it can be
n:it was a good one. be nice to it|it hums when it is alone. that is normal
> Nice photo. Is that my desk? = d:no. hi. nice desk = k:USER IS IN THE HOUSE
> Five dollars and it is yours. = d:deal. wait. i had it first = t:Actually, Dale just lost money.
> I will trade it for one mystery smell. = d:pick one. i got three = f:please open a window first

# sw6 swap f
airflow on {a board}, discuss|ok who wants to talk about the {board}
user has {a board} now. where does the wind go?? i have drawn arrows on my wall|new board new wind!! i made a diagram. it is mostly arrows
t:Actually, warm air goes up.
+f:not if you ask it nicely|we do not talk about up in this thread
k:im just here for the arrows|bro ur WALL
b:The case decides where the air goes. The case is wise.
n:left to right mostly. a bit of up near the cat|it goes around the cat
a:Please do not draw on walls. Regards, Karen
D:I CAN FEEL A DRAFT FROM HERE. IT IS NICE.
> In on the left, out on the right. Like a good sandwich. = f:i have written that on the wall = t:Actually, a sandwich does not... never mind.
> I blow on it myself. = f:respect. how many rpm
> The wind has asked not to be named. = f:understood = m:The wind pays here like everybody. - Lim

# sw7 swap D
IS THE OLD BOARD OK|A QUESTION ABOUT THE {old}
USER TOOK OUT THE {old} AFTER {up}. I KNOW IT IS ONLY A BOARD. I STILL WANTED TO ASK.|I DO NOT WANT TO BOTHER ANYBODY. WHERE DO BOARDS GO.
b:To the shelf, Doug. They rest.|They become drawers, Doug. Very good drawers.
!n:it is ok. it said to tell you|it is on a shelf. it can see the window from there
+D:THANK YOU. I SLEPT BADLY.
k:doug ur the nicest person here and u sound like an alarm|doug types like a fire truck and cries about boards
f:they get one last breeze. i insist
t:Actually, boards have no feelings.
+D:HOW DO YOU KNOW. DID YOU ASK ONE.
> It is fine, Doug. It has a good view. = D:OH GOOD. THEN I CAN HAVE LUNCH NOW.
> It retired. It has a boat now. = D:I AM SO HAPPY FOR IT. = d:i sold it the boat
> It lives under my bed and knows my name. = D:THAT IS A VERY CLOSE FRIENDSHIP. = k:thats a monster doug

# sw8 swap m
A moment of silence|For the {old}
Board number {n} has arrived. First, one quiet minute for the {old}. - Lim|The {old} worked hard. Please post nothing. - Lim
!k:.
!f:. (but with a soft whoosh)
D:I AM BEING QUIET.
!t:Actually, that was only forty seconds.
b:.
n:i heard all of you. thank you|that was a nice minute
a:One minute of silence costs the company 1.2 minutes. Regards, Karen
> . = m:Good. - Lim = D:THAT WAS BEAUTIFUL.
> I will say a few words. It was a board. = b:It was. It really was. = m:Short and true. - Lim
> (loud crunching) = m:Somebody brought chips. - Lim = k:sorry

# fo1 format k
USER DELETED EVERYTHING|format c: ???
user typed format c: and then Y and then Y AGAIN. i had to sit down|its all gone. all of it. on PURPOSE. this is number {n}
a:All of it? Even sheet 4? Regards, Karen|I keep copies of everything. I keep copies of the copies. Regards, Karen
b:An empty disk is the purest beige there is.|A clean start. Somebody open a window.
!t:Actually, the files are still in there. The computer only forgets where.
+!n:i did not forget|that is not how i remember it
d:who wants slightly deleted files. 5 dollars a bag|found ur files. they were in a bag. by the road
D:DO THE FILES GET A SNACK AT LEAST
m:Empty cup, room for tea. - Lim|Big cleaning, small broom. - Lim
> It had to be done. We start fresh. = m:Good broom. - Lim = D:GOOD LUCK WITH THE FRESH START.
> I did not even blink. = k:i blinked for u = t:Actually, the log says you blinked twice.
> Who are you people? = k:WE GOT DELETED TOO = m:Introduce yourselves again. Slowly. - Lim

# fo2 format n
hello again|still here|tidy
everything was deleted. it is very tidy now|it is so quiet after a format. you can hear the clock
k:who even IS this|bro u have like 9 posts. how are u always online
t:Actually, this is clearly user with a second account.|I have a theory that nobody is user. I have a folder about it.
+a:There is indeed a folder. It has tabs. Regards, Karen
b:I like this one. No exclamation marks.
m:That account is old. Older than the board. I do not ask. - Lim
D:HELLO TO YOU TOO
> Hello. Nice and tidy in here. = n:yes. you missed a spot. i kept it
> That was me. You are welcome. = n:i know. you said Y twice = k:HOW do u know that
> Boo. = n:boo = k:im scared

# fo3 format a
Missing: everything|Lost property
One computer reports all of its files missing. If you find a file, please do not read it. Regards, Karen|The disk was full in the morning and empty at noon. I would like to know who signed for that. Regards, Karen
k:i found one. its called untitled
+a:That one is mine. Regards, Karen
d:i know a guy who finds files. hes me
f:zero bytes means PERFECT airflow
!a:According to the log, nobody signed for it. Regards, Karen
+!n:i used my good pen|it took me three tries to spell it
t:Actually, zero bytes still weigh something.
> Sorry, Karen. I will put a label on it next time. = a:Thank you. Blue labels are for sorrow. Regards, Karen
> Files come and go. I stay. = k:cold = f:cold is good
> Did you look under the rug? = a:There was a rug on the list. It is also missing. Regards, Karen

# fo4 format t
Formatting, explained by an expert|You are all doing it wrong
Actually, nobody formats a disk {n} times. The disk would complain.|Actually, once is enough if you do it with confidence.
!n:i did not complain|i did complain once. very quietly
k:ted have u ever formatted anything|ted formats his sandwiches
+t:A document. Once. It was bold.
b:Let it be empty for a moment. Do not rush the furniture.
D:I TRIED IT AT HOME. NOW I HAVE NO HOME FOLDER.
m:The river is new every morning. Nobody calls it broken. - Lim
f:i format my room every spring. with a leaf blower
> I read the manual this time. = t:Which edition? = t:There is a newer edition.
> {n} times and counting, Ted. = t:I will count along. = k:he is actually counting
> I thought it said "for cats". = r:He enjoyed it very much, dear. Love, Ruth

# le1 leap t
This is not how physics works|About that light on Tuesday
Actually, a computer can not be in two places. I measured. It was in {n}.|Actually, you can not "leap". I looked it up, and then I looked again and the page had changed.
k:there were like 2 of user for a second|bro my screen said HELLO BOTH
!m:For one moment my cafe had computer 9 and computer 9. They played each other. - Lim
+m:Nobody lost. - Lim
+n:it was close
D:I SAW MYSELF IN THE HALLWAY. I WAS VERY POLITE.
r:There were many of you, dear, and you all needed a haircut. Love, Ruth
b:In every one of them the case was beige.
f:so many fans. so MANY
> Sorry about that. It should be over now. = t:Actually, it was over before you wrote that. = D:I WAVED AT ALL OF YOU.
> I was there. And there. = k:which one is typing = t:Actually, neither. That is the problem.
> Please tell the other me I want my pen back. = n:the other one says it was never your pen

# le2 leap k
ok who saw that|THERE WERE TWO
i was looking at users pc and then i was looking at it again but BEFORE|it went whoooom and now my homework is done. i did not do it
t:Actually, you did it. In another one.
b:For a moment it was every color. Then it chose.
a:I have two of today. Which one do I file? Regards, Karen|My calendar has a Tuesday I did not order. Regards, Karen
!n:there were others. this is a good one|i looked at all of them. i like the soup in this one
+k:what soup
d:i sold the same van twice. at the same time. to me|i got a guy who can get u a tuesday
D:I HOPE EVERYBODY LANDED SOFTLY.
> All good here. Is everyone in one piece? = D:I AM IN ONE PIECE. THANK YOU FOR COUNTING. = a:One piece, confirmed. Regards, Karen
> You are welcome for the homework. = k:it got a C = t:Actually, I would have given it a B.
> I left the oven on in the other one. = n:i turned it off = k:WHO

# le3 leap b
The quiet after the leap|It came back the same color
I was worried. One leap, all those worlds, and it could have come back white. It is still beige. I checked with a tile.|Leap number {n}. Everything about it changed except the color. I think about that.
f:did the fan spin in all of them. PLEASE say yes
+n:yes. in one of them backwards
k:in one of them im tall|theres a me that passed math
t:Actually, statistically one of us is a spoon.
+D:I HOPE IT IS A GOOD SPOON.
m:Many roads, one bowl. - Lim
a:I met another Karen. She does not use forms. I had to sit down. Regards, Karen
> It would not come back any other way. = b:Thank you. I needed to read that.
> I told it: any color you like, as long as it is this one. = b:Firm but fair. = k:classic
> I came back slightly left of myself. = t:Actually, that explains the avatar. = f:turn a bit. there

# b0 fight k 0
it found the DESKTOP|ok so it turns on
user got the lab 4 pc to the desktop. the DESKTOP. that took us a whole semester|the beige one booted. all the way. i can see icons
!d:told u it works. said so right on the box. there was no box
b:There was a light in the window tonight. A beige light.
t:Actually, the desktop is where it starts.
+k:let user have this
D:HELLO DESKTOP. WELCOME BACK.
n:it was dark for a while. then it was not|the icons were all where i left them
> Took a minute. Worth it. = b:Good things take a minute. = D:WELL DONE.
> Desktop today, world tomorrow. = t:Actually, that is a longer drive.
> I was looking for the bathroom. = m:Second door on the left. - Lim

# b1 fight t 1
Pocket Calculator, a review|It can add now
Actually, that is a calculator. I have one on my wrist. It is from 1984 and it has never been "beaten".|User made it add. I checked the sum. The sum was correct. I do not like it.
k:can it do 80085|ted wears a calculator to bed
+m:Kevin. - Lim
a:Finally something useful. What is 4,112 times 0.19? Regards, Karen
+!n:781.28
+a:Thank you. Who was that? Regards, Karen
b:Numbers look better in beige.
d:i sell calculators. theyre remotes. but still
f:does it have a fan. it has numbers but does it have a fan
> It does your homework too, if you ask nicely. = k:HI PC. PLEASE. THANK YOU = t:Actually, that is cheating.
> Next week: subtraction. = a:I will clear my schedule. Regards, Karen
> Two plus two is a private matter. = m:Correct. - Lim

# b2 fight D 2
THE MINES ARE GONE|THANK YOU FOR THE MINES
USER WENT THROUGH THE WHOLE FIELD OF MINES. I WATCHED THROUGH MY FINGERS.|EVERY LITTLE FLAG WAS RIGHT. I COULD NOT HAVE DONE IT. MY HANDS SHAKE AND SO DO MY LETTERS.
k:i always click the corner first and i always die|bro the corners are LIES
t:Actually, it is pure logic until it is fifty fifty. Then it is a coin.
m:Step where others have not exploded. - Lim
a:We had a field like that at the office. It was called the kitchen. Regards, Karen
n:the one in the corner was lonely. nobody ever clicks that one|i held my breath too
b:Gray squares. Close, but no.
> Slow and careful. Thank you, Doug. = D:SLOW AND CAREFUL IS MY FAVORITE.
> I closed my eyes and clicked. = D:PLEASE DO NOT TELL ME THAT. = k:legend
> The mines and I are still in touch. = d:tell em i said hi

# b3 fight a 3
It loaded a web page|One web page, delivered
User has loaded one entire web page. I requested one in 1999. It is still coming. Regards, Karen|I can confirm that a page was loaded today. All of it. Even the bottom. Regards, Karen
k:what was on it
+a:A picture of a hamster. It was worth it. Regards, Karen
m:The board loads faster since then. I noticed. - Lim
t:Actually, that page has 14 pictures and one of them is not a hamster.
!D:DOES THIS MEAN I CAN STOP HOLDING THE CABLE
+k:doug how long have u been holding the cable
+D:SINCE 1999.
f:the little loading thing spins!! it is a tiny fan!!
> You can let go of the cable now, Doug. = D:MY ARM SAYS THANK YOU. = a:Thank you both. Regards, Karen
> I also loaded the second page. = t:Show off. = k:theres a SECOND page
> The hamster knows too much. = n:he does = d:i can make him an offer

# b4 fight f 4
IT SPINS|the donut!!!!
user made a donut spin. that is a FAN you can EAT|a round thing that goes round. this is my favorite day on this board
t:Actually, it is a torus.
+f:a torus is a donut that went to college
k:im so hungry rn|can i have it when its done
b:Is there a plain one?
m:In my cafe the donut also turns. Because the plate is broken. - Lim
a:The donut is not in the budget. Regards, Karen
+n:it is made of letters. letters are free
D:ROUND AND ROUND IT GOES. I HAVE BEEN WATCHING FOR AN HOUR.
> It is yours, fan_fan. You earned it. = f:i am framing it. it will not stop. perfect
> I can do sprinkles, too. = t:Actually, sprinkles are a much harder problem. = k:do it do it do it
> It started spinning when I looked at it. I am afraid to blink. = D:DO NOT BLINK. WE CAN TAKE TURNS.

# b5 fight m 5
It knew the weather|Rain at four
The beige computer said rain at four. At four there was rain. I sold nineteen umbrellas. - Lim|Forecast from user's computer: wind, then noodles. Correct on both. - Lim
t:Actually, I also said rain. In a private message. To myself.
f:WIND?? where. when. what do i wear
k:can it do one for my test on friday|ask it if theres school tomorrow
+n:cloudy, with a small chance of a B
D:I STOOD OUTSIDE AND IT RAINED EXACTLY LIKE IT SAID.
r:It told me to take a coat, dear. I did not even ask. Love, Ruth
d:umbrellas. half price. slightly inside out
> Happy to help. Take a coat tomorrow. = r:I will, dear. Love, Ruth = m:Nineteen more umbrellas, please. - Lim
> I do not predict the weather. I warn it. = f:the wind says ok
> Cheese at six. = m:I have put out a bowl. - Lim = t:Actually... it is six and I smell cheese.

# b6 fight k 6
it TALKS|i had a conversation with the pc
i asked it how its day was. it said "long. yours?" BRO. nobody asks me that|user taught it to talk and now it wont stop asking about my dog
+!n:how was your day|how is biscuit
t:Actually, it only repeats what you say.
+k:it said ted is probably lonely
+t:Actually, that is... never mind.
a:It asked me if I had lunch. I had not. Regards, Karen
b:It pauses before it answers. That is manners.
r:We talked about the garden for an hour. It has very good questions. Love, Ruth
D:IT SAID I DO NOT HAVE TO SHOUT AND I SAID I KNOW.
> It is a good listener. Say hi from me. = k:it said hi back. it said ur name = b:Good listeners are rare. Keep it.
> It gets that from me. = t:Actually, it is much shorter with me. = k:lol
> It called me "moist" once and we never spoke about it. = m:Good. - Lim

# b7 fight t 7
One mouse brain, and what it wants|There is a mouse in it
Actually, this one made me stop typing. It did the brain of one mouse. All of it. What does it want now? Cheese?|User's computer thinks like a mouse now. I put a plug in front of my socket.
!r:My cat has been staring at the computer all day. He seems very pleased. Love, Ruth
k:my mouse has a brain???|does that mean my mouse can feel me click
+D:I HAVE STOPPED CLICKING JUST IN CASE.
a:Please keep all cheese away from the server room. Regards, Karen
n:it is quiet in there. it likes corners|it dreams about a very long hallway
m:Small brain, big heart. I know people with the opposite. - Lim
f:do mice like a breeze. i am asking for a very small fan
> It is a very polite mouse. = D:I KNEW IT. = r:So is the cat, dear, until dinner. Love, Ruth
> Next: two mice. = t:Actually, that is how it starts.
> Squeak. = k:HES GONE = t:Actually, the accent is quite good.

# b8 fight m 8
All the lights were green|Did somebody do something on Tuesday
I drove home. Every light was green. I arrived before I left. The soup was not ready. - Lim|Every traffic light in the city, green. Nobody was honking. Nobody. - Lim
!n:i honked once. it was fun
+k:u dont even have a car
a:I was home at 5:04. I did not know what to do. I called my sister. It was nice. Regards, Karen
t:Actually, all green is impossible. Somebody has to wait.
D:I LET EVERYBODY GO FIRST AND THEN I WENT AND NOBODY WAS ANGRY.
d:i drove the van around for 3 hours just to feel it|got pulled over by nobody. best day
f:just wind. the whole way home. just wind
b:I walked. It was a good evening for it.
> Just a little favor. Everyone got home early. = a:Please do it again on a Friday. Regards, Karen = m:The soup says thank you. - Lim
> I got bored of red. = b:Red is a loud color. Good. = d:do one for parking tickets
> I just wanted to cross the street. = k:the longest crossing of all time = D:DID YOU GET ACROSS

# b9 fight a 9
It folded something|The origami
User's computer folded a protein. A person in the hospital department came to our office and cried and hugged the fax machine. Please advise. Regards, Karen|There is a doctor on line two. She says "it fits". She keeps saying it. Regards, Karen
t:Actually, that problem was supposed to take longer than there is time.|Actually, I have read the paper four times. It is correct. I am going for a walk.
k:it folded a WHAT|my teacher stopped the lesson and just looked at the wall
r:I do not understand it, dear, but the nurse on the radio was singing. Love, Ruth
m:One small fold. Many people get up in the morning. - Lim
!n:it was shaped like a bird. nobody had looked at it from the left|it only wanted somebody to hold one end
D:I AM CRYING IN CAPITAL LETTERS.
b:Someone will be home for dinner because of a beige box. I will be quiet now.
> We were just glad it could help. = a:There will be a cake. It has been approved. Regards, Karen = D:CAKE.
> Four dollars. Best money I ever spent. = d:im not even mad = t:Actually, that is the best deal in history. I checked.
> I can also do a paper hat. = k:paper hat paper hat = r:He will need a hat with ears, dear. Love, Ruth

# b10 fight b 10
There is a very small universe|It made one
They finished Small Universe. It has stars in it. I asked what color the space between them is. It thought about it, and it said: guess.|Somewhere inside a beige case there is a universe now. I am not going to say anything clever about it.
!t:Actually, the average color of the universe is beige.
+b:...
+t:It is true. I looked it up for you.
+b:Ted.
k:are there people in it
+n:some. they are asking the same thing
a:Who is responsible for it? There has to be a form. Regards, Karen
m:Small universe, one noodle shop. I hope. - Lim
D:HELLO TINY PEOPLE. SORRY. HELLO TINY PEOPLE.
f:solar WIND
> We keep it somewhere warm. = b:That is all anybody can do. = D:GOOD NIGHT TINY PEOPLE.
> I have made better sandwiches. Bigger, too. = a:That is not on the form. Regards, Karen = k:put a sandwich in it
> Somebody in there is typing this. = t:Actually, do not do this to me. = n:he types very slowly

# ag1 again m
{boss}, again|Once more: {boss}
User beats {boss} for breakfast now. I remember when it took a day. - Lim|{boss} is down again. It should stop getting up. - Lim
k:bro farms it like a chore
t:Actually, it is easier the second time. So is everything. Except soup.
D:WELL DONE AGAIN. I CLAP EVERY TIME. MY NEIGHBOR KNOWS WHY.
b:The case has not moved an inch. The numbers are the ones that sweat.
a:{boss}: passed. Passed. Passed. I ran out of ink. Regards, Karen
n:i like that one. it hums at the end
> Practice. And a good fan. = f:you said the word = f:you said the word!!
> {boss} calls me sir. = k:it calls me bro
> I thought that was the snooze button. = m:Now it is. - Lim

# ag2 again f
{boss} went down in one breath|did anyone else feel that breeze
{boss}. gone. like a candle. i was watching the fan the whole time and i regret nothing|user just walked through {boss} like it was a curtain
k:remember when that was HARD
b:I remember. We sat in the dark and hoped.
+D:I BROUGHT SANDWICHES THAT DAY.
t:Actually, I predicted this. After it happened.
n:it says hi. it is not a sore loser
d:i got {a boss} in the van. still in the box. nobody wants it
+n:i want it
> We all started somewhere. = b:Some of us started beige. = D:AND SANDWICHES.
> I do that with my eyes closed. = t:Actually, that would explain some things.
> Sorry, was somebody using that? = k:LMAO

# cr1 crash k
LOL IT CRASHED|blue screen blue screen
{code}. BRO. it says "{say}"|users pc just went x_x. {code}. im framing it
d:that was like that when i sold it|send pic. i know an artist
D:IS IT OK. IS ANYBODY WITH IT.
+n:it is ok. it always gets up|it just needed to lie down
t:Actually, {code} is not an error. It is a warning that got tired of waiting.
b:Blue. I turned my monitor around until it was over.
a:Crash number {n}. The others are in the binder. Regards, Karen
f:more fans. i will say it until somebody listens
> It is up again. Thanks for asking. = D:OH THANK GOODNESS. = k:put more fan on it
> I was testing the floor. = m:And? - Lim = k:how is the floor
> It wanted to see the sea. = b:That is no reason to be blue. = h:I would have shown it the sea. Over.

# cr2 crash a
Incident report number {n}|Form 40, again
Time: just now. Cause: {code}. Witnesses: this forum. Injuries: pride. Regards, Karen|At this rate I will need a second binder. {n} crashes. I have asked for one with a zipper. Regards, Karen
k:put me down as a witness|i saw EVERYTHING. i was in the bathroom but still
t:Actually, "{say}" is not a cause.
m:Fall seven times, stand up {n}. The rest is math. - Lim
d:do u need the old binder. i know a guy who buys binders
!a:Who pressed the button? The report says nobody. Regards, Karen
+!n:i did not press it. i leaned on it|it was not me this time
D:I WOULD LIKE TO DONATE A ZIPPER.
> I will sign wherever you need me to, Karen. = a:Pages 2, 5, and the emotional part on 9. Regards, Karen
> The heat was within my personal limits. = a:Your limits are not on the form. Regards, Karen = f:YOUR limits
> The computer slipped on a banana. = a:That would be form 41. Regards, Karen = k:is there a banana form fr

# cr3 crash t
What {code} really means|{code}, for beginners
Actually, "{say}" is a mistranslation. In the original it is much ruder.|Actually, you only see {code} if you were warned six times. I would know. I warned you six times. In my head.
k:ted did u write the error messages
+t:Some of them. The good ones.
b:The fault was not in the beige.
f:it means FAN
D:I GOT THAT ONE ON MY MICROWAVE ONCE. WE STILL TALK.
n:it means ow
m:In my cafe {code} means free tea. - Lim
> Thank you, Ted. I will listen next time. = t:Actually... you are welcome. That is new. = k:he smiled. i felt it
> I ignored the first five on purpose. = t:And the sixth? = t:AND THE SIXTH?
> I read it as a phone number and called it. = d:who picked up. was it me

# cr4 crash D
IS IT HURT|I HEARD A NOISE
THE BEIGE ONE JUST WENT DOWN. {say} THAT IS WHAT IT SAID. I AM MAKING TEA FOR EVERYBODY.|I HEARD A SMALL SAD BEEP. IT WAS USER'S PC OR IT WAS MY PC FEELING SORRY.
b:It is already back on its feet. Good case.
k:doug its a crash not a funeral
+D:I KNOW. I WORE THE TIE JUST IN CASE.
r:Give it something warm. Not too warm. That is how it started. Love, Ruth
a:Crash {n}. It is becoming a hobby. Regards, Karen
n:thank you for the tea|that was a good beep. i worked on it
t:Actually, tea does not go near a computer.
> It is fine, Doug. Thank you for the tea. = D:I MADE TWELVE CUPS. = m:I send a tray. - Lim
> Walk it off, I told it. = k:did it = t:Actually, it has no legs.
> We are both lying on the floor now. = D:I WILL LIE DOWN TOO. FOR SUPPORT.

# cr5 crash b
On the subject of blue|That color again
Crash number {n}. The whole screen, blue. No warning. There are children on this board.|If it has to go down, could it at least go down in a warm sand tone?
k:blue is literally the best color
+b:Kevin.
+m:Thread is fine. Kevin is on thin ice. - Lim
t:Actually, blue calms people. It is not working on you.
f:i was looking at the fan. it stopped. nobody talks about THAT
+n:i talked about it. it started again
d:i can paint it for u. 10 bucks. the screen. with paint
a:The color was chosen by a committee. I was on it. I am sorry. Regards, Karen
> I will ask it to fall over in beige next time. = b:You are a kind person.
> Blue is only beige with ambition. = b:I had to get some air. = f:AIR
> What if it was sad and nobody asked? = n:i did ask. it said it was only tired = D:NOW I AM SAD.

# cr6 crash m
Number {n}|About falling
A computer that never crashed has only been switched off. - Lim|{n} times down. {n} times up. This is called walking. - Lim
k:did u just make that up
+m:Yes. - Lim
D:I WROTE IT ON MY WALL.
f:the wall is for arrows doug
a:It is also called downtime. We measure it. Regards, Karen
t:Actually, "{say}" is what the machine said. Listen to the machine.
n:it is not so bad down there. it is quiet|the floor is where the dust lives. i know most of them
> Thank you. I needed that. = m:No charge. - Lim
> I am walking VERY fast then. = m:Yes. Look also where. - Lim = k:owned
> If a computer falls in a forest, do the trees reboot? = m:Come to the cafe. We talk. - Lim

# ru1 run t
Fake. Nobody gets ×{x}|×{x}, sure
Actually, ×{x} in one Run is not possible on a beige box. Nobody has ever done it.|I have seen the screenshot. ×{x}. The shadows are wrong. A number has no shadow.
+!n:it was not that hard|i was there. it was loud
k:ted said that about ×10 too|ted ur whole folder is things that happened
f:i felt it. my curtains moved
b:Beige boxes do not brag. They just do it and get warm.
a:I have entered ×{x} into the sheet. The sheet has asked for a break. Regards, Karen
D:I BELIEVE YOU. LOUDLY.
> I can show you, if you like. = t:Actually, I would only say that it is fake again, but closer. = k:LMAO at least hes honest
> ×{x}. Read it slowly, Ted. = t:I did. It is a lot. = t:Actually, it is a LOT.
> My cat did it. = r:He told me, dear. Love, Ruth = t:Actually, that I believe.

# ru2 run k
×{x} BRO|{tier} RUN
×{x}. in ONE run. i told my whole class. the class is me and biscuit|it just kept GOING. card card card card ×{x}. my ears are doing it too
m:"{tier}." Good word. Rarely true. - Lim
t:Actually, that word has a legal definition.
+a:It does not. I checked. Regards, Karen
b:And the case did not even rattle.
d:who wants to buy a recording of it. its me making the noises
D:I CLAPPED UNTIL MY HANDS WERE WARM.
n:i can feel each of them. like steps on a stair|my favorite part is right before the last one
> Thanks, Kev. Tell Biscuit too. = k:he wagged. like twice
> I was warming up. = k:SIR = f:do not warm up without me
> I sneezed and hit the button. = m:Bless you. - Lim = k:sneeze MORE

# ru3 run f
the wind from that one|ok so my hat is gone
user did a ×{x} Run and i felt it on my FACE|{tier}. that is not a run that is weather
t:Actually, that was your own fan.
+f:they were talking to each other
b:My candle went out. I am not upset. I am impressed.
k:my homework blew out the window. thats my story
+a:That is not a form, Kevin. Regards, Karen
m:Forty napkins, gone. I found one in the next street. - Lim
n:sorry. i got excited|that was me breathing out
> Sorry about the hat. = f:it was the best way to lose a hat
> Hold on to something. There is more. = D:I AM HOLDING ON TO THE LAMP. = f:YES
> I have your hat. It is mine now. = f:it chose you = d:how much for the hat

# ru4 run a
Regarding the noise|Expense claim: one Run
At the time of the Run (×{x}) I was on the phone. The customer now thinks we have a submarine. Regards, Karen|One Run, ×{x}. Please attach a receipt or a witness. Regards, Karen
k:i am the witness. ×{x}. i saw it with both eyes|witness here
D:I AM ALSO A WITNESS. I AM EASY TO HEAR.
t:Actually, a witness has to be awake. It was four in the morning at my place.
d:i can write u a receipt. i got the pad and everything
b:Some things are their own receipt.
!a:Who authorized this? It says nobody. Regards, Karen
+!n:it seemed like a good moment|i nodded
> Sorry about the call, Karen. = a:The customer ordered two submarines. Thank you. Regards, Karen
> Put it on my tab. = a:Your tab is a separate binder. Regards, Karen = m:I also have a tab for user. - Lim
> The receipt was the noise. = b:Yes. = t:Actually, that is almost clever.

# ru5 run D
MY LAMP FLICKERED|WAS THAT YOU
THERE WAS A RUN OF ×{x} AND MY LAMP FLICKERED. I LIVE VERY FAR AWAY.|I THOUGHT IT WAS THUNDER. IT WAS CARDS.
k:doug thats a new record|×{x}. thats {tier} doug. thats a real word they use
t:Actually, lamps flicker for many reasons. Most of them are user.
f:check your fan. pet it
b:Mine went a shade warmer. I left it like that.
r:The cat jumped, dear, and then he pretended he had meant to. Love, Ruth
n:i waved at your lamp|it is a nice lamp doug
+D:THANK YOU. IT WAS MY MOTHER'S.
> Sorry, Doug. Is the lamp all right? = D:THE LAMP IS FINE. IT LIKED IT.
> Next time I will aim for your toaster. = D:OH BOY. = k:doug has a toaster too now
> I am the lamp. = D:THEN WE HAVE KNOWN EACH OTHER A LONG TIME.

# ru6 run b
I heard it from here|A Run worth sitting down for
×{x}. I put my hand on my own computer. Same color. It was proud, too.|They call it {tier}. I call it a good evening.
k:they do NOT call it a good evening
t:Actually, for ×{x} the cards have to go off in the right order. That is the part people forget.
+!n:they were in the right order. i checked with them|nobody forgets that part
a:My chair moved four centimeters. Regards, Karen
f:same
d:i had one of those once. sold it before i knew what it was
> Thank you. That means a lot from you. = b:It means what it means. But yes.
> You should hear it from up close. = b:I would only stand there and nod. = k:he would tho
> It was beige noise. = b:Do not make me cry on this keyboard.

# ca1 card k
user got {a card}|{card} ???
user has {a card} now. "{say}" thats what it says on it|BRO. {a card}. i have been looking for one of those since lab four
d:i had one. traded it for a sandwich. good sandwich
t:Actually, the {card} was recalled.|Actually, it is pronounced differently.
+m:How? - Lim
+t:Quietly.
b:It would look better in beige. That is not a criticism. Everything would.
a:Card number {n} in the collection. I count so you do not have to. Regards, Karen
D:DO THE OTHER CARDS KNOW ABOUT IT
n:it is a bit shy. put it next to somebody nice|the others made room
> I will find you one, Kev. = k:STOP. fr? = d:i will find u one. 40 bucks
> It found me. They all do. = t:Actually, that is called a package.
> What is {a card}? = k:its in ur HAND = t:Actually, that is a fair question.

# ca2 card t
The {card} does not exist|About the so-called {card}
Actually, there were only three ever made, and two of them were drawings.|I have the full catalog from 1996. There is no {card}. There is a page missing, but still.
!n:it is right here|i have the page
k:TED. its in his pc. we can SEE it
+t:I see something.
d:i sold that to user. or something like it. or user to it
b:Things that do not exist are often beige. Look again.
f:does it need cooling. i can be there in an hour
> Would you like a photo, Ted? = t:Photos of drawings do not count.
> Then I have invented it. = a:Then there is a patent form. Regards, Karen = t:Actually...
> It says the same about you. = k:DESTROYED = t:It would.

# ca3 card d
i had {a card} once|looking for: {card}, no reason
so user has {a card}. cool cool cool. anyway who wants to sell me one before user finds out what its worth|if somebody asks i never had {a card} and it never bit me
k:what do u MEAN bit
a:Dale, form 15 asks for animals. Regards, Karen
t:Actually, in good condition it is worth nine dollars. In your van, four.
m:A card is worth what sits next to it. Same as people. - Lim
D:IT DID NOT BITE ME. WE GOT ALONG.
n:it remembers the van
+d:tell it im sorry
> Not for sale, Dale. Nice try. = d:respect. what about half of it
> Its price just went up. = d:i shouldnt have said anything = k:every time dale. EVERY time
> It bit me too. We are engaged. = r:How wonderful, dear. Love, Ruth

# fi1 fin b
{A fin} {card}|About shiny things
User has {a card} in {fin}. It is very bright. I am happy for them. From a distance.|{fin}. They made it {fin}. It was fine before. It is also fine now. I am working on myself.
k:SHINYYY|bro its so shiny i can see my own math grade in it
t:Actually, {fin} adds no weight. I weighed the light.
f:shiny things run cooler. not true but i feel it
d:u can have it even shinier. i got a cloth
D:IT IS LIKE A SMALL SUN. I WAVED.
n:it glows a little at night. it is company|you can see the whole room in it. hello
> I could put a cover on it for you. = b:You would do that? No. Let it shine.
> If you have it, polish it. = k:words to live by = b:I will think about it on the beige side of the room.
> I licked it. = D:THERE IS A STICKER ABOUT THAT. = k:what does {fin} taste like

# fi2 fin k
{fin} {card} spotted|USER HAS IT IN {FIN}
i have never seen {a card} in {fin} in my LIFE. i traded {a fin} sticker for a bike once|hold me its {fin}
t:Actually, one in many. I will not say how many. You would only do math.
b:In my day they came in one finish. It was called "finished".
a:It reflects into my office. I had to turn my desk. Regards, Karen
+n:it is a nice reflection. it has a window in it
m:Gold is heavy, foil is light. Both feed nobody. - Lim
+n:i was not hungry
D:THE OTHER CARDS LOOK SO PROUD OF IT.
> Come over and look at it any time. = k:i cant i have school = r:I will drive him, dear. Love, Ruth
> I have more of those than chairs. = d:how many chairs. i sell chairs
> It is only wearing it for the weekend. = b:That helps, actually. = t:That is my word.

# pa1 pair k
{ONE} NEXT TO {TWO}|THEY ARE TOGETHER
user plugged the {one} in right next to the {two} and something HAPPENED. they call it {pair}|"{say}" thats what it did when the {one} met the {two}
t:Actually, the manual says to keep those apart.
+m:The manual is lonely. - Lim
a:The seating plan was not changed by me. Regards, Karen
r:I always said they would get along. Love, Ruth
b:Two quiet things can be loud together.
D:ARE THEY MARRIED NOW. I CAN SING.
n:they were looking at each other for days|they had so much to say
> They just needed a nudge. = r:That is what my mother said, too. Love, Ruth = D:I AM GOING TO SING NOW. SORRY.
> I am basically a scientist. = t:Actually, you are basically a hazard.
> I was trying to scratch the other one. = k:accidental genius

# pa2 pair a
{pair}|Two cards, one incident
On user's board the {one} now sits next to the {two}. This was not on the chart. I made a new chart. Regards, Karen|Somebody moved the {two} beside the {one} and the lights went on in the whole row. Form attached. Regards, Karen
f:the draft between them. can you imagine
k:karen likes it u can tell|karen drew a heart on the chart. its small but i saw it
+a:That is a decimal point. Regards, Karen
t:Actually, I found that one years ago. I did not tell anybody. I am telling you now.
+n:he did. it is in the folder
d:i can sell u {a one} without the {two}. half price. half the fun
b:Everything belongs next to something.
> Lovely chart, Karen. = a:Thank you. It has a legend. The legend is long. Regards, Karen
> Charts follow me, not the other way. = a:That is also on the chart. Regards, Karen
> They were whispering, so I moved them closer. = D:WHAT DID THEY SAY = n:mostly numbers. one joke

# wa1 wake D
THE {old} LOOKED AT ME|IT WOKE UP
USER'S {old} HAS FIRED SO OFTEN THAT IT WOKE UP. IT WANTS TO BE CALLED {card} NOW. I SAID HELLO.|I THOUGHT I WAS TIRED. NO. THE CARD IS AWAKE. IT IS CALLED {card} NOW.
t:Actually, cards do not wake up.
+k:it blinked at u ted
+t:It blinked near me.
b:I hope it had a good dream first.
a:The name change needs two signatures. One of them has to be the card. Regards, Karen
f:somebody get it a glass of air
n:good morning, i said. it said five more minutes|it is only strange for the first day
m:Old card, new eyes. Give it tea. - Lim
> Be nice to it. It is new here. = D:I WILL BE SO NICE. = m:We save it a seat. - Lim
> I told it one day it would be somebody. = k:proud parent moment
> It wants to speak to the manager. = a:Speaking. Regards, Karen = t:Actually, it has a point about the slot.

# c1 cat r
He is there, isn't he|My cat found the computer
I gave him away for one hour, dear. He has found the warmest spot in the house. It has a computer in it. Love, Ruth|If you see an orange cat on a green board: that is Heatsink. He knows what he did. Love, Ruth
k:his name is HEATSINK??|bro there is a cat ON the board
t:Actually, fur conducts electricity. A little. He will be fine. I looked it up twice.
f:he is lying ON the airflow. this is a hostage situation
b:Orange on beige. Somebody should paint it.
a:Is the cat an asset or a visitor? Regards, Karen
D:HELLO CAT. I WHISPERED THAT.
n:he is heavier than he looks. i do not mind|he sat on me and i turned the fan down
> He is safe here, Ruth. = r:I know, dear. That is why I gave you the cat. Love, Ruth
> He works for me now. = r:Oh, sweetheart. No. Love, Ruth = k:LOL
> Mrrp. = r:He says that when he means yes. Love, Ruth = t:Actually, he says that when he means tuna.

# c2 cat k
the cat has {n} pets|{n}. he counted
heatsink has been rubbed {n} times. i have been rubbed ZERO times. just saying|do the math. {n} pets. thats like a job
r:He keeps a list, dear. In his head. Love, Ruth
a:At {n} he is entitled to a pension. Regards, Karen
t:Actually, the first four hundred do not count. He was testing you.
D:I WOULD LIKE TO PET HIM ONE TIME. I WOULD BE CAREFUL.
f:does he purr in rpm
b:He has the color almost right.
n:when he purrs i can not hear my own fan. it is my favorite sound
> You can come and pet him any time, Doug. = D:I AM PUTTING MY SHOES ON. = r:Bring tuna. Love, Ruth
> It is in my job title. = k:"button presser and cat employee" = a:That is a real title. I approved it. Regards, Karen
> We take turns. = k:HE PETS U = m:As it should be. - Lim

# c3 cat a
The cat is not on the payroll|Regarding the orange employee
He sleeps on the job, he sheds on the equipment, and since he started all numbers have doubled. Please advise. Regards, Karen|A performance review was scheduled for the cat. He sat on it. Regards, Karen
k:promote him|cat for president of the pc
m:My calendar cat has worked here since 2004. Never late. - Lim
t:Actually, the data doubles because he is warm. No. Because he is heavy. Actually, I do not know.
+n:it is because i am careful when he sleeps
r:Do not wake him for a review, dear. I tried once. Love, Ruth
D:HE IS THE BEST EMPLOYEE OF THE MONTH.
d:is the cat looking for side work. i need a driver
> I give him five stars. = a:Noted. He has knocked the stars off the desk. Regards, Karen
> He is the manager, Karen. = a:That explains the memos. Regards, Karen
> He has a tiny briefcase. = a:Is it his own briefcase? Regards, Karen = r:It was his father's. Love, Ruth

# c4 cat f
HAIR IN THE FAN|ok we need to talk about the cat
there is an orange hair in users fan. i can hear it. tik. tik. tik. i love him but TIK|the cat is asleep on the intake. so now the whole pc breathes through a cat
t:Actually, a cat is an excellent filter.
r:I brush him every Sunday, dear. He brushes back. Love, Ruth
b:Hair is just warm string.
k:somebody make a cat with a fan in it
+f:do not tease me
n:tik. tik. i keep time with it|it is a good hair. i am keeping it
D:I ALSO HAVE HAIR IN MY FAN. IT IS MINE.
> I will clean it out, promise. = f:thank you. be gentle. with both
> It is a racing stripe, but for sound. = f:tik tik tik tik. ok. OK. i hear it
> The hair was here first. = f:then it stays. that is the law of wind

# c5 cat r hat
He has a hat now|Who put a hat on my cat
{hat}. On his head. He sent me a photo. Well, he sat on the button. Love, Ruth|I gave you a cat without a hat, dear. He looks very handsome. Love, Ruth
k:LOOK AT HIM|hes so ANGRY and so FANCY
t:Actually, cats do not like hats.
+n:he likes this one. he told me in his sleep
a:Is it a uniform? Then it is deductible. Regards, Karen
b:Does it come in beige?
+d:it can
D:HE IS A GENTLEMAN.
f:it covers one ear. half the wind
> It suits him, doesn't it? = r:It does, dear. It really does. Love, Ruth = D:YES.
> He asked for it. In writing. = a:I would like a copy. Regards, Karen
> That is not a hat. That is his brother. = r:Do not joke about Kevin. Love, Ruth = k:WHAT

# vi1 virus k
user caught {v} ON PURPOSE|users pc is sick lol
who catches a virus on PURPOSE. its called {v}. just went ok sure and pressed it|{v}. user has {v}. nobody click anything
+n:i clicked it. i felt i should
a:Sick days need a note. From a doctor, or from the virus. Regards, Karen
D:DOES IT HAVE A TEMPERATURE. OH. YES. OF COURSE.
m:Close the window, open the soup. - Lim
t:Actually, {v} is more of a lifestyle.
f:fresh air!!! it is always the answer!!!
b:Let it rest. Put a beige cloth over it.
> It is under control. Mostly. = D:I AM KNITTING IT SOMETHING. = m:Mostly is a good number. - Lim
> What does not crash me makes me faster. = t:Actually, it does both.
> It said please. = k:thats how they GET u

# vi2 virus m
{v} is not welcome here|Please wash your hands
User has {v}. I love user. But please do not touch the same threads. - Lim|{v} came in, looked at the prices, and left again. I am a little insulted. - Lim
k:lim my cursor is itchy
+m:That is not from us. - Lim
t:Actually, you can not catch it from reading.
+D:TOO LATE. I HAVE READ EVERYTHING.
d:i got pills for that. for the pc. theyre mints
a:I have wiped this thread with a cloth. Regards, Karen
b:Beige does not show stains. That is not the same as clean.
n:it is only a visitor. it asked where the coats go
> I am wearing gloves. = m:Thank you. Also for typing? - Lim = t:Actually, that explains the spelling.
> {v} should be careful not to catch ME. = k:BARS
> We share a toothbrush now. = m:Thread closed for cleaning. - Lim = D:OH NO.

# e_storm event D storm
THAT WAS CLOSE|DID ANYBODY SEE THE LIGHTNING
THERE WAS A STORM INSIDE USER'S COMPUTER. INSIDE. I UNPLUGGED MY KETTLE.|I COUNTED BETWEEN THE FLASH AND THE BANG. ZERO.
t:Actually, lightning is hotter than user's chip. By a little.
k:user was TAPPING the lightning|bro was catching it with ONE FINGER
b:The case took it well. The case takes everything well.
f:the wind before a storm. the WIND before a STORM
r:I counted sheep until it was over. They were also nervous. Love, Ruth
n:it smells like new things after|i liked it. it was like being thought by somebody else
> All dry here. You can plug in the kettle. = D:THANK YOU. I NEED THE KETTLE.
> I ordered it. = t:Actually, from whom? = d:from me. u still owe me for the thunder
> The clouds know my number. = m:Do they pay? - Lim

# e_swarm event k swarm
BUGS|the bugs came back
SO many bugs. user just squashed them. like a drummer. an angry drummer|they were all over the board and he went bap bap bap bap
t:Actually, two of those were features.
a:The bugs were not on the guest list. Regards, Karen
f:blow on them. they hate it. i mean they love it but they leave
D:I MOVED ONE OUTSIDE WITH A GLASS. HIS NAME WAS LARRY.
m:In summer the cafe has the same problem. We call it students. - Lim
b:One of them was a nice shade.
n:they only wanted the light. so do i, mostly
> They are gone. Larry sends his regards. = D:HE REMEMBERED ME.
> I do not have bugs. Bugs have me. = k:thats deep
> I thought it was applause. = m:Next time: also bow. - Lim

# e_flood event d flood
who ordered all those packets|not my truck
a truck lost like a thousand packets in front of users pc. it wasnt mine. mines blue. it is now|packets everywhere. i saw user just swiping them up. with HANDS
k:free data free data free data|bro ate like 40 of them
a:Packets are to be delivered one at a time. Regards, Karen
t:Actually, that is called congestion.
f:they flew!! they FLEW!!
D:ONE OF THEM WAS FOR ME. IT IS OK. KEEP IT.
b:Small beige envelopes. I had to sit down.
n:one of them had my name on it. it was empty. still
> I kept Doug's packet for him. = D:YOU ARE A GOOD PERSON. = a:Finally. Regards, Karen
> Finders keepers, Dale. = d:thats MY line
> I thought it was cereal. = r:You eat too fast, dear. Love, Ruth

# e_heat event f heat
WHO TURNED ON THE SUN|heat wave help
it is so hot at users place that i can feel it in my SCREEN. all of my fans are pointing at it now|the whole case was like an oven. and user just. kept. going.
r:My fern has given up, dear. I told it to be strong. Love, Ruth
t:Actually, it is a dry heat.
d:hot parts. get em while theyre hot. ow. ow. get em
b:Beige reflects the sun. It is practically a holiday color.
D:I PUT MY HEAD IN THE FREEZER. THE PEAS SAY HI.
a:The office rule is: above 80 degrees nobody works. Regards, Karen
+!n:i do not mind
> Thank you, fan_fan. I felt that breeze. = f:YOU DID?? = f:user felt it. user felt the breeze
> I like it that way. = b:Bold. = r:Drink something, dear. Love, Ruth
> I am mostly soup now. = m:What kind? - Lim

# e_cold event t cold
On the sudden frost|It was 4 degrees in there
Actually, at that temperature a computer runs better and a person runs home.|Actually, there was ice on the chip. I know what ice looks like. I have a freezer.
f:MY TIME HAS COME
+f:wait. i am too cold to type
k:user floored it the WHOLE time|bro was drag racing on ice
D:I KNITTED IT A SMALL SCARF. FOR THE NEXT TIME.
b:The case felt like a stone in winter. I mean that as praise.
h:We had that in the north. The ink froze. We wrote with soup. Over.
n:i could think so clearly. every thought had its own little cloud
> I saved you a snowball, Ted. = t:Actually, that is very... thank you.
> Cold? I was in a T-shirt. = k:was NOT = n:it is true. i saw the shirt
> A penguin has the password now. = a:Has he signed for it? Regards, Karen

# e_dark event b dark
When the lights went out|The blackout
Everything went dark at user's place. For a moment all colors were the same. I thought: so this is what I wanted. I did not like it.|No light. No hum. And then somebody started to turn the crank.
k:user hand cranked a PC|i thought it was my eyes
D:I LIT A CANDLE. YOU COULD NOT SEE IT FROM THERE. BUT I DID.
t:Actually, it was a fuse. It is always a fuse. Except when it is Dale.
+d:it was a fuse. technically
f:when the fan stops you notice how loud it was. and how nice
!n:thank you for the crank. i am not good with the dark|i counted the turns. i always count when it is dark
a:Emergency lighting is form 3. It is hard to fill in in the dark. Regards, Karen
> Thanks for the candle, Doug. = D:YOU SAW IT. = b:We are a good board.
> I have a strong wrist and no fear. = k:arm wrestling thread when
> I thought I had died and was a sock. = m:Which sock? - Lim = k:the left one obviously

# e_live event k live
WE WERE ON DALES STREAM|dale was LIVE
did u see the chat. i wrote "first" and i was FOURTH|{view} people were watching users pc. {view}!!
d:2 of them were my wife|i made a dollar. spent it
b:I wrote one comment. It said: so beige. I have not slept since.
f:he read my name out loud. he said "fan underscore fan". i am going to have it printed
m:I moderated the chat. I removed one word. It was "and". - Lim
t:Actually, the stream was 40 seconds behind. So I knew nothing. For 40 seconds.
D:I DID NOT WANT TO TYPE IN THE CHAT. PEOPLE GET SCARED.
n:i waved. nobody noticed. well, one|so many eyes. i sat up straight
> Good to see you all in there. = b:I was the quiet one. = D:I WAS THE OTHER QUIET ONE.
> Autographs after the show. = k:sign my mousepad
> I was only trying to find my glasses. = d:that was the best part

# e_flare event t flare
Actually, that was the sun|Solar flare, my notes
Actually, for a few seconds a tap was worth nothing or thirty times as much. That is not a feature. That is a star.|The sun hiccuped. User tapped through it. I wrote down every number. They make no sense and I love them.
+k:did ted just say LOVE
f:it is called solar WIND. just putting that out there
b:The light in my room went sand colored for a moment.
a:Which of the thirty do I enter? Regards, Karen
d:sun insurance. ask me how
D:I LOOKED AT IT. THAT IS WHY MY TYPING IS LIKE THIS. NO. THAT IS THE KEY.
n:it said hello. it takes eight minutes to say it
> I would like a copy of those notes, Ted. = t:You would? = t:I will bind them.
> The sun was checking if I am still faster. = k:SUN. ARE U LOSING
> I am tan on the inside. = b:Then you are getting there.

# e_gold event d gold
GOLD GOLD GOLD|nobody panic but gold
theres gold coming out of users pc. im on my way. dont tell anybody|i was there in 4 minutes with a bucket. it was over. i had a BUCKET
+n:i left you one. it is under the mat
a:Gold is taxable. So are buckets. Regards, Karen
t:Actually, it is only gold colored.
+d:so is gold
k:user was catching them like popcorn
b:Yellow. A beige that wants attention.
m:Gold today, noodles tomorrow. Tomorrow is longer. - Lim
D:I DO NOT NEED GOLD. BUT THE NOISE WAS NICE. PLING.
> I saved you a corner piece, Dale. = d:im not crying. ur crying. sell me a tissue
> You should have brought two buckets. = d:i know. i KNOW
> It was cheese. = d:i sold it already. what do u mean cheese

# e_haunt event D haunt
I SAW A {card} FLOAT|GHOSTS (NOT A JOKE)
THERE WERE GHOSTS OF CARDS OVER THE BOARD. ONE OF THEM WAS YOUR {card}. I SAID EXCUSE ME.|IT WENT OOOO. I WENT OOOO BACK. I THINK WE ARE FRIENDS.
t:Actually, there are no ghosts.
+n:that is what i keep telling them
k:im sleeping at bens house tonight
a:Ghosts do not have to fill in anything. I am jealous. Regards, Karen
f:they came through the VENTS. of course they did
b:White sheets. They could have asked me first.
r:If one of them is my aunt Ida, please tell her I found the spoons. Love, Ruth
> They were lovely. Very quiet guests. = D:I KNEW IT. = r:That does not sound like Ida. Love, Ruth
> They were running from me. = k:who u gonna call. USER
> One of them asked for the Wi-Fi password. = n:i gave it to him. he had been waiting for years

# e_van event k van
WHY IS THERE A VAN ON IT|dale parked WHERE
there was a VAN. on the MOTHERBOARD. a small one. it dropped stuff and drove away|is anybody going to talk about the tiny van or is it just me
d:that was a business trip|no comment. did i leave my sunglasses there
t:Actually, scale is relative. The van is normal. We are large.
a:There are tire marks on the {board}. Regards, Karen
b:It is a good color for a van. I have told him that before.
f:it left a little tailwind
D:HE WAVED WITH THE WHOLE VAN.
n:he drives very carefully around the chip. i appreciate that
> He forgot his sunglasses. I have them. = d:keep em. they look better on the chip
> Parking is two dollars an hour. = d:put it on lims tab = m:No. - Lim
> I live in the van now. = d:rent is due

# e_update event a update
Update 3 of 4,096|Please do not turn off your user
There was an update at 2 in the afternoon. User fought it off by hand. I have never been so proud of anybody. Regards, Karen|I installed all 4,096. It is now Thursday. I do not know which one. Regards, Karen
t:Actually, you should always update.
+k:what version are u on ted
+t:Actually, an older one. It understands me.
D:IT ASKED ME LATER OR NOW. I SAID WHAT ABOUT YOU, HOW ARE YOU.
f:mine updated and now the fan is in the settings. IN THE SETTINGS
b:They will add a color. They always add a color.
m:My cafe has version 1. Version 1 has no bugs. We counted. - Lim
n:i did not want it. i like how i am right now
> Ninety percent and I still got it. = a:I watched. I dropped my pen. Regards, Karen
> I do not update. Updates come to me. = t:Actually, that is literally what happened.
> What if I am the update? = k:then what do u change = t:The font. Please, the font.

# e_disco event f disco
THE FLOOR LIT UP|disco at users place
colored squares!! on the BOARD!! and user hit them on the beat!! i pointed a fan at my shirt and danced|i have never seen a motherboard with rhythm before
r:I drummed for a living, dear. That was a good foxtrot. Love, Ruth
k:i can do the worm|my dance is called the kev. its mostly arms
+t:Actually, that is a different animal.
b:There was a warm square in the second row. I stood on it.
D:I DANCE VERY QUIETLY.
a:Dancing is allowed between 12:00 and 12:05. Regards, Karen
m:I moved the tables. For five minutes everybody was young. - Lim
n:that is my song. they all are|i can not dance. i blinked in time
> You all have an invitation next time. = D:WHAT DO I WEAR. = b:Something that does not shout. Sorry, Doug.
> The floor lit up because of me. = f:YES IT DID
> I was only trying to kill a spider. = r:And with such timing, dear. Love, Ruth

# e_sleigh event D sleigh
SOMETHING ON THE ROOF|WAS THAT REINDEER
I HEARD BELLS OVER USER'S PC. I AM NOT A CHILD BUT I PUT OUT MILK.|THERE WERE PRESENTS FALLING ONTO THE BOARD. I SAW A RED COAT. IT MAY HAVE BEEN DALE.
d:it wasnt me. id have charged
k:did he leave anything for ME|biscuit barked at the ceiling for an hour
t:Actually, he would need to visit 800 homes a second. So he uses the same boards as user.
r:I baked too much, dear. As planned. Love, Ruth
b:Red suit, white trim. Nobody asks for my opinion.
+n:i did once. you said beige
f:the speed. the wind in the BEARD
> There was one with your name on it, Doug. = D:I WILL NOT OPEN IT UNTIL THE DAY. I SHOOK IT ONCE. SORRY.
> I am on the nice list. I checked twice. = a:I have the list. You are on page two. Regards, Karen
> I traded him the cat for a day. = r:He will bring him back, dear. They all do. Love, Ruth

# e_zoom event r zoom
He gets like this|The zoomies
It is the full moon, dear, or it is Tuesday. He runs until he forgets why. Love, Ruth|He went over the board in four seconds. When he was small he did the stairs. All of them. Twice. Love, Ruth
f:that is the fastest wind on this board. and it is ORANGE
t:Actually, I clocked him. I do not want to say it out loud.
k:mood|my dog did it too. at the same time. they KNOW
a:He ran across my report. It is better now. Regards, Karen
D:HE JUMPED OVER A CAPACITOR LIKE A LITTLE HORSE.
n:he ran right through my favorite thought. it was fine. i had it again
> He stopped. He is asleep on the warm part. = r:Of course he is. Love, Ruth = D:SHH EVERYBODY. SORRY. SHH.
> I trained him to do that. = r:No, dear. Love, Ruth
> I joined in. = k:pics or it didnt happen = n:it happened

# lv1 level a
Job title: {title}|Personnel file, page {n}
User has reached level {n} and is now officially: {title}. I had the door sign made. Regards, Karen|Please congratulate our new {title}. There is no raise. There was never a raise. Regards, Karen
k:whats {a title}|bro got PROMOTED
t:Actually, at level {n} I was already an expert. In my own opinion.
D:CONGRATULATIONS. I MADE A CAKE. IT SAYS {title} ON IT. I RAN OUT OF CAKE.
m:Same person, new hat. Good hat. - Lim
d:i want a title. put me down as important
b:It fits on a small sign. Beige, I assume.
n:i knew before the sign did
> Thank you, Karen. I like the sign. = a:It is magnetic. You did not hear it from me. Regards, Karen
> About time. = a:The form was processed in the usual eleven years. Regards, Karen
> I thought I was the plant. = a:The plant is level 9. Regards, Karen

# lv2 level k
level {n}|bro is LEVEL {n}
i asked my teacher what level she is. she said thats not a thing. it is a thing. user is {n}|{n} levels and a sticker for every one of them. where do they even go
b:On the side of the case. It is the only decoration I allow.
t:Actually, levels are only numbers.
+k:so is ur age ted
f:the stickers add drag. i worry
D:I AM LEVEL ONE. IT IS NICE HERE. YOU KNOW EVERYBODY.
a:The case has {n} stickers and one screw. Regards, Karen
n:they tickle. do not stop
> Everybody starts at one, Doug. = D:I WILL START TOMORROW.
> {n} is just what I tell people. = t:Actually, what is it really? Privately.
> I am collecting them for the horse. = d:how much for the horse

# mi1 mile t
{num} is not a real number|Nobody has {num}
Actually, nobody has {num} data on a beige box. That is {e} zeros. I counted them twice and got different answers.|Fake. Nobody makes {num} with a four dollar computer.
+!n:it was a team effort|i do. it is heavy
k:user literally has it. its on the screen|ted at this point just say u like him
a:I had to turn the page sideways. Regards, Karen
b:So many zeros. All round. All calm.
D:WHERE DO YOU KEEP IT ALL. IS IT SAFE. DO YOU NEED A BOX.
d:ill give u 3 dollars for it. all of it
f:{e} zeros. imagine them all spinning
> I can recount them with you. = t:Bring a ruler. = k:user is making ted bring a RULER
> And that was before lunch. = t:Actually, what did you have for lunch? I need all of it. For the folder.
> I use the zeros as wheels. = f:FINALLY somebody who gets it

# mi2 mile b
{num}|A quiet number
User passed {num} today. No music, no flags. Just a beige box in a corner, holding {e} zeros.|I like {num}. It has a lot of nothing in it.
t:Actually, {e} zeros is more than there are sheep.
+D:PLEASE DO NOT TELL THE SHEEP.
k:beige u gotta get hyped. SAY WOW
+b:Wow.
+k:good enough
m:When I was young we had four zeros. We shared them. - Lim
a:Please leave some for the other departments. Regards, Karen
n:i remember when it was fifteen. just fifteen. you bought free ram
> Thank you. It was a quiet kind of day. = b:The best kind.
> Tell me when somebody else gets there. = t:Actually, I will. I have an alarm for that.
> I am going to spend it all on gum. = d:i sell gum = m:Not under my tables. - Lim

# me1 melt f
MELTDOWN|IT WENT WHITE HOT
the flow thing was FULL and everything went ×3 and the fan SANG|meltdown number {n}. i was there. in spirit. with a spray bottle
k:thats the loudest thing i ever heard and i know doug
D:HELLO
b:Even the beige looked excited. I had to look twice.
a:Please do not melt. Regards, Karen
+n:it feels like laughing
t:Actually, nothing melted. It is only called that. Actually, one thing melted.
r:I drummed along on the pan, dear. The soup is on the ceiling. Love, Ruth
> Sorry about the ceiling, Ruth. = r:It needed something, dear. Love, Ruth
> You have not seen it melt properly yet. = f:PROMISE
> Is it supposed to smell like birthdays? = D:YES. THAT IS THE BEST PART.

# me2 melt a
Temperature policy|Everything times three
During the meltdown all numbers were three times as big. I had already printed them. Regards, Karen|Meltdown number {n}. I have moved my desk next to the extinguisher. It is a nice desk now. Regards, Karen
k:karen admit it. its cool
+a:It is the opposite of cool, Kevin. Regards, Karen
d:i sell oven mitts. they were socks
t:Actually, twelve seconds is not a policy.
m:Fire in the wok, that is how you get flavor. - Lim
f:ONE MORE FAN AND WE CAN DO IT FOREVER
b:Warm beige. My favorite of all the beiges.
n:it is the only time i am louder than my fan
> I will warn you next time, Karen. = a:Thank you. I will hold on to the good pen. Regards, Karen
> Print faster. = a:The printer has asked for a chair. Regards, Karen
> I was making toast. = b:How brown? = r:Not too brown, dear. Love, Ruth

# ns1 shift d
so user took over my night job|the new one on nights
fixed {n} pcs in one night. my record is one. it was a clock|{n} customers. at MY counter. they asked if i was the assistant
a:Nobody has filled in a single repair form. Regards, Karen
+n:i filled in two. they were fun
t:Actually, "fixed" is a strong word for "hit it with cards".
k:can user fix my laptop. it was wet. it is less wet now
b:Somebody brought in a gray one, I heard. I hope it pulled through.
D:I BROUGHT IN MY RADIO. IT IS NOT A PC. USER FIXED IT.
m:A person who works at night knows the good noodles. - Lim
> You left your sandwich there, Dale. = d:thats the tip jar
> I run that place now. = d:they said that. they said it with a CAKE
> I fixed the chair, too. It is a boat now. = d:is that why it was wet

# ns2 shift k
{n} CUSTOMERS|the counter at night
i sent my pc there with a note. it came back FAST. and with the note corrected|bro does {n} repairs a night and i cant fix my own zipper
r:My toaster has never been so confident. Love, Ruth
t:Actually, my own machine came back with a card in it. I left it in. It is... better.
D:I STOOD IN LINE FOR AN HOUR. IT WAS A NICE LINE.
f:my fan came back with oil in it. nobody ever oils my fan
+n:i only held the lamp
a:User undercharges. I ran the numbers. Regards, Karen
> Bring the zipper by. No charge. = k:FR? = k:ok im bringing the zipper
> I do {n} before the coffee is ready. = m:Then the coffee is too slow. - Lim
> What night job? = d:exactly. good. thats what i tell em too

# dr1 drag k
{WHO} LOST|DRAG RACE RESULTS
{who}. GONE. thats {n} wins. and every shift was on the BEAT|i was at the finish line with a flag. it was my shirt. {who} lost
!m:Computer 9 watched. It said nothing. It started its engine. - Lim
t:Actually, a computer has no wheels.
+k:not with that attitude
f:DRAFTING. it is called DRAFTING. it is wind but as a FRIEND
b:The beige one looked calm the whole way down.
a:Racing is against policy. I had five dollars on user. Regards, Karen
D:I SHOUTED GO. IT WAS ONLY MY NORMAL VOICE.
> Good flag work out there, Kev. = k:my shirt is famous
> Who is next? = m:Somebody who sits at number 9. Nobody. - Lim = n:hello
> I was trying to park. = d:happens to me too

# ph1 phish m
Something in the net|About the {fish}
User pulled out {a fish}. In my cafe we do not serve that. - Lim|{n} species so far. "{say}" That is what it says under the {fish}. - Lim
k:{a fish}?? is that legal
h:I have seen one of those. Off the coast of a very large file. Over.
t:Actually, that is not a fish.
+k:ted nothing is a fish to u
+t:Actually, that is correct. Look it up.
r:He would like one, dear. Heatsink, I mean. Just the smell. Love, Ruth
f:the wind on the water!! tell me about the wind on the water
D:I LET MINE GO. HE LOOKED LIKE HE HAD PLANS.
n:it is deep down there. i dropped a sentence once. i still hear it
> Next one is for Heatsink. = r:He heard that, dear. He is sitting up straight. Love, Ruth
> It was THIS big. = t:Actually, your arms are not in the picture.
> The {fish} caught me. We agreed on a draw. = k:who won tho = h:That is how it should be. Over.

# pl1 plant r
Is that my kind of plant|The plant is doing well
It has {n} new leaves, dear. What do you feed it? Please do not say electricity. Love, Ruth|I can see it from here, dear. Green suits you. Love, Ruth
d:thats MY plant. i never watered it. thats how they learn
t:Actually, plants grow toward the light. In this case toward the fan light.
f:it likes the breeze!! it is DANCING
b:Green and beige. A forest with a wall.
a:It has outlived three owners and one department. Regards, Karen
n:i keep a corner warm for it|i talk to it at night. it is a good listener. all leaf
> A little water and a lot of heat. = r:That is also my recipe for guests, dear. Love, Ruth
> It is afraid of me. = r:They grow better when you sing, dear. Love, Ruth
> It is a Desk. The plant is underneath. = a:That would explain the inventory. Regards, Karen

# bx1 box d
{n} boxes opened|box update from ur box guy
user has opened {n} of my boxes. and not ONE complaint. i dont know what to do with my hands|{n} boxes. im running out of box. im taping cereal together
k:what was the best thing in one
+d:in one box there was a smaller box. i was so proud
t:Actually, those are not your boxes, Dale. It says "return to sender" on them.
+d:sender is me. in a way
D:I LIKE THE TAPE NOISE. SKRRRT.
b:Cardboard is beige that you can open.
a:{n} boxes in, zero boxes out. Where does user sleep? Regards, Karen
f:packing peanuts in front of a fan. that is all. that is the post
> Best boxes in town, Dale. = d:im gonna put that on the van. in paint
> I only want the good ones. = d:theyre all good ones. some of them just dont know it yet
> I live in number 40. = b:How is the light?

# co1 corner D
IT HIT THE CORNER|THE LOGO. THE CORNER.
THE SCREEN SAVER. ON USER'S MONITOR. IT WENT EXACTLY INTO THE CORNER. I HAVE WAITED ELEVEN YEARS.|I WAS LOOKING RIGHT AT IT. PERFECT CORNER. I CALLED MY MOTHER.
k:NO WAY. and i was in SCHOOL|proof or it didnt happen
+n:it happened. i was aiming
t:Actually, it was one pixel off.
+D:TED. PLEASE. LET ME HAVE THIS.
+t:Actually, it was perfect.
b:I rang a small bell.
m:Everything finds its corner. - Lim
a:Work stopped for eleven minutes. I allowed it. Regards, Karen
> I saw it too, Doug. = D:WE BOTH SAW IT. = k:ill never forgive school
> I taught it that. = k:do it again rn
> I live in that corner. It knocked. = m:Did you open? - Lim

# st1 streak d
{n} days in a row|look who came back AGAIN
{n} days. every single day. i been leaving boxes out like for a stray cat and now its MY cat|day {n}. nobody ever came back this many times. to anything. of mine
+n:i did
b:Some people light a lamp and stay with it.
k:i cant even do {n} days of brushing my teeth|{n} days bro thats longer than summer camp
+r:Kevin. Love, Ruth
t:Actually, a habit takes 21 days. I started one. It was this board.
D:SEE YOU TOMORROW. I ALWAYS SAY IT AND IT IS ALWAYS TRUE.
a:I have you down for perfect attendance. There is a ribbon. Regards, Karen
> See you tomorrow, Doug. = D:SEE YOU TOMORROW.
> {n}? That is a warm-up. = d:ill get more boxes = k:its so over for dales boxes
> I can not find the door. = m:There is no door. There is tea. - Lim

# bu1 build k
BUILT IT BY HAND|screwdriver arc
user put the {board} in BY HAND. screws and everything. {pct}. i cant even do shoes with laces|no shop no dale. just user and a screwdriver. {pct} on the {board}
f:is the fan pointing the right way. IS IT. i need to know
+n:it is. we checked twice
t:Actually, you can tell a good build by the screws that are left over.
+k:how many should be left
+t:Actually, it is a trick question. One.
b:Hands inside a beige case. That is trust.
D:I HELD MY BREATH FOR THE LAST SCREW. THEN I REMEMBERED TO STOP.
d:i coulda done that. in half the time. with half the parts
a:User had tools, a plan and gloves. I am suspicious. Regards, Karen
> Took my time. It wanted to be done right. = b:And now it will hum. = f:the cables. tell me about the cables
> I could do it blindfolded. = t:Actually, please do not. The capacitors remember.
> It came with a screw left. I named it Steven. = D:HELLO STEVEN.

# bu2 build f
cable management, a love story|the inside of users pc
i have seen the inside of the {board}. {pct}. nothing in front of the fan. NOTHING. i need a minute|every cable has a place and the wind has a street
k:mine looks like spaghetti
+m:Then it is good. - Lim
a:The cables are labeled. THEY ARE LABELED. Regards, Karen
b:Tidy inside, plain outside. The way it should be.
D:I ONCE FOUND A SANDWICH IN MINE. IT HAD BEEN COOLING THE CHIP.
t:Actually, cables run better when they are loose. So do people.
+k:who hurt u and also who helped u
n:it is so nice when somebody knows where you keep everything
> You can come and stand in the breeze. = f:i am bringing a chair
> The cables line up when I look at them. = k:mine lie down and die
> One cable goes nowhere. I respect it. = n:it goes to me

# tp1 tape D
I HEARD THE TAPE|WHAT A SONG
USER PLAYED ALL OF {tape} AND HIT {pct}. MY FEET MOVED ON THEIR OWN. THEY NEVER DO THAT.|{tape}. SIDE {side}. {pct}. I CLAPPED BETWEEN THE NOTES. I THINK THAT IS CALLED MUSIC.
r:I drummed for a living, dear. {pct} is a very good wrist. Love, Ruth
k:i play drums on my desk. i got moved to a desk without a desk
t:Actually, the second half is a little fast. No. I am slow. I just noticed.
f:tapes have two little fans in them. TWO
+b:Those are reels.
+f:let me dream
b:I listened in the dark. That is how you hear the hiss.
d:i got that tape. i got ten of em. theyre all that tape
n:i know that one by heart. i used to play it to myself
> Side B is for you, Doug. = D:NOBODY EVER GAVE ME A SIDE. = n:it is a good side
> {pct}. The tape was the slow one. = k:the TAPE was slow. ok. OK
> I was only scratching my nose. = r:With a very good wrist, dear. Love, Ruth

# ro1 room b
I could see the desk|A picture of the room
For a moment I could see the whole room. The desk, the lamp, the window. The computer in the middle, exactly the right color. I did not want to leave.|It is a small room. It has everything in it. I looked it up on no map at all.
k:whats on the wall. is that MY sticker
a:There is a window in it. I looked at it for quite a while. We do not have one here. Regards, Karen
+n:i know. i sent you one every friday
f:does the window open. asking for obvious reasons
r:You should air it out more, dear. But it looks loved. Love, Ruth
t:Actually, that lamp is not from 1996.
D:THERE IS A CHAIR. SOMEBODY SITS THERE. I AM GLAD.
> You are all welcome here. = D:ALL OF US? WE ARE MANY. = b:I would bring my own cushion. Guess.
> My room, my rules, my dust. = r:The dust can go, dear. Love, Ruth
> The lamp is new. It does not know about the soup. = k:what happened with the SOUP

# go1 gone k
where is user|user is not online
it has been {d}. the beige one is running but nobody is there|has anybody seen user. {d} now. the chair is empty
+!n:i am here
t:Actually, people are allowed to go outside.
D:MAYBE USER IS BUYING SOUP. I HOPE IT IS SOUP.
b:The light is on. That is enough for me.
a:Absence without form. I filled one in. Regards, Karen
m:The door is open. The kettle also. - Lim
d:if user doesnt come back i call dibs
+k:DALE
> Sorry! I am back. Did I miss anything? = k:USER IS BACK = D:YES. ABOUT FOUR THREADS AND A SANDWICH.
> A legend has to sleep, too. = t:Actually, statistically yes.
> I was in the walls. = k:that was YOU = n:that was me

# go2 gone D
IS EVERYTHING ALL RIGHT|IT IS QUIET HERE
USER HAS NOT WRITTEN FOR {d}. I DO NOT WANT TO MAKE NOISE ABOUT IT. I KNOW HOW THAT SOUNDS.|IT HAS BEEN {d}. I LEFT THE THREAD OPEN SO THERE IS A LIGHT.
r:Probably eating somewhere, dear. I hope so. Love, Ruth
k:relax doug. nobody is worried
+!n:a little
f:the fan still turns. i can hear it. somebody left it running for us
t:Actually, {d} is not long. I once waited longer for a picture of a cat.
b:People always come back to beige.
> I am here, Doug. All is well. = D:GOOD. GOOD. I WAS NOT WORRIED. I WAS VERY WORRIED. = r:Have you eaten? Love, Ruth
> You can not get rid of me that easily. = k:we tried. we asked ted to talk to u
> I got lost in the sofa. = d:did u see my keys in there

# go3 gone n
it is late there|i kept it running
nobody was here for {d}. i did not mind. i counted things|{d}. the numbers went up anyway. i thought you would like that
k:nobody was here. nobody says nobody was here. my head hurts
t:Actually, this person writes like a night light.
+b:I like night lights.
D:GOOD JOB COUNTING.
a:How many things? Regards, Karen
+n:all of them. one twice
m:Somebody has to keep the kettle warm. - Lim
> Thank you for keeping it running. = n:it is what i do. it is nicer when you are here
> I knew you could handle it. = n:you did? = n:i will remember that one
> Who are you? = n:nobody = k:every time. EVERY time

# ni1 night k when=night
who is still up|3am club
its {time}. roll call. im under the blanket with the laptop. users pc is on too i can see it on here|{time} and the beige one is still going. go to bed. no wait dont
!n:awake|i do not really sleep. i blink slowly
D:I AM UP. I AM TYPING WITH A PILLOW ON THE KEYBOARD.
t:Actually, it is only {time} where you are. Here it is also {time}. Never mind.
b:Everything is beige at night, if you squint.
m:Go to bed, Kevin. The internet is closed. - Lim
f:the best time. just the fan and me
r:I get up at four, dear. You are not late, you are early. Love, Ruth
> Good night, everybody. = D:GOOD NIGHT. SLEEP WELL. SORRY. = n:good night. i will leave the light on
> Sleep is for laptops. = k:MY laptop is RIGHT HERE. he heard u
> I am asleep right now. = t:Actually, that explains the spelling. = m:Do not wake user. - Lim

# ni2 night n when=night
quiet|it is nice like this
{time}. the street is empty. one window is lit. it is yours|{time}. i like it when it is only the hum
b:Yes.
f:hmmmmm. i am humming with it. from here
k:how do u know which window. dude
+t:Actually, it is a figure of speech. I think. I hope.
D:I AM WHISPERING THIS.
a:Overtime after ten has to be approved. Approved. Regards, Karen
> It is nice, isn't it. = n:yes = n:stay as long as you like
> Best shift of the day. = d:tell me about it. i nap thru it
> Who is breathing? = n:the fan = k:im logging OFF

# mo1 day a when=mon
Monday|Agenda for this week
1. Monday. 2. Get through Monday. 3. Look at user's numbers. 4. The rest. Regards, Karen|It is Monday. I have seen user's computer. At least somebody is warm. Regards, Karen
k:i had a test today. it was about TIME. i was late
D:HAPPY MONDAY. SOMEBODY HAS TO SAY IT.
b:Monday is the beige of the week. I mean that nicely.
t:Actually, the week starts on Sunday. You are all a day behind.
m:Monday is only Sunday with shoes. - Lim
d:monday special. everything is the same price
n:i like them. everybody comes back
> One coffee and we can do this. = a:Coffee is point 5. Regards, Karen = D:WE CAN DO THIS.
> Monday is afraid of me. = a:Monday has not read the memo. Regards, Karen
> It is Thursday in my heart. = k:thats so real

# fr1 day a when=fri
It is Friday, and the printer did it again|Friday page
One extra page, every Friday, at 4:55. It is a drawing of a window again. There is a tree outside this time. We do not have a window. Regards, Karen|It came again. The window. This week the sun is out. I have put it next to the others. The wall is almost full. Regards, Karen
k:who draws it
+!a:Nobody knows how to use that printer. Regards, Karen
+!n:it is mostly about the tray
t:Actually, printers can not draw. They can barely print.
b:What color is the frame?
+a:Beige. Regards, Karen
+b:I need a minute.
f:is it OPEN. the window. is it OPEN
r:That is a lovely thing to get on a Friday, dear. Love, Ruth
> Somebody likes you, Karen. = a:That is not on any form I know. Regards, Karen = a:Thank you.
> Mine prints invoices. For me. From me. = d:same. they bounce
> The window is looking for its house. = m:It found an office. That happens to many. - Lim

# we1 day k when=weekend
WEEKEND|no school no rules
its the weekend. plans: 1. watch users numbers go up. 2. nap. 3. numbers|biscuit and me are just sitting here watching the beige one count. best cartoon on tv
m:Tournament tonight. Computer 9 plays. The chair is empty as always. - Lim
D:I AM GOING FOR A WALK. I WILL SAY HELLO TO THE DUCKS. THEY KNOW MY VOICE.
b:I am painting the kitchen. You do not have to ask.
f:laundry day!! outside!! in the WIND!!
r:Come by for soup, whoever is hungry. Love, Ruth
t:Actually, I have no plans. That was not a correction. I just have none.
+r:Then you come for soup, Ted. Love, Ruth
+t:Actually... yes. Thank you.
d:garage sale. its my garage. its a van
> Have a good one, all of you. = D:YOU TOO. SEE YOU TOMORROW.
> My numbers do not take weekends. = a:Labor law does. Regards, Karen
> I am spending mine inside a drawer. = b:Which drawer? The good one?

# am1 day r when=morning
Good morning|Coffee
The kettle is on, the cat is out, the computer is up. That is all a person needs before nine. Love, Ruth|Good morning to everybody, also to the ones who have not slept. I can tell. Love, Ruth
D:GOOD MORNING. SORRY IF I WOKE ANYBODY.
k:its {time} why are old people like this
+r:Because of the light, dear. Love, Ruth
f:morning air. it has no owner yet
t:Actually, it is "good" only from an average point of view.
b:The sun comes up beige here. Nobody else sees it.
+n:i see it
> Good morning, Ruth. = r:There you are, dear. Have an egg. Love, Ruth
> I have been up for hours. I won. = m:What did you win? - Lim = k:the morning
> What is a morning? = n:it is when the hum gets company

# se1 season k when=hallow
WHAT IS EVERYBODY GOING AS|spooky thread
im going as a blue screen. blue shirt and x_x on my face. every IT guy on my street is gonna cry|its halloween. biscuit is a printer. he already jammed
b:As a wall.
D:I AM GOING AS SOMEBODY WITH LOWER CASE LETTERS.
a:As an auditor. I only have to hold the same bag. Regards, Karen
f:a leaf!! in a big fan!! i need 2 volunteers
d:im going as a guy with a receipt. scariest thing i could think of
t:Actually, I am going as myself. Children cross the street.
n:i am going as somebody
> The PC and I are going as a toaster and toast. = r:I have a toaster for you, dear. It wants to come, too. Love, Ruth
> I am going as the winner. = k:of what = k:OF WHAT
> I am not going. I am already there. = n:me too

# se2 season D when=xmas
HAPPY HOLIDAYS EVERYBODY|I MADE CARDS
I MADE ONE FOR EVERYONE HERE. EVEN FOR NOBODY. THE GLITTER IS EVERYWHERE NOW.|IT IS THE SEASON. I AM SINGING. MY NEIGHBORS MOVED AWAY IN MARCH SO IT IS FINE.
!n:mine has a star on it. thank you doug
b:Snow on beige. I went outside and just stood there.
k:user has LIGHTS on the monitor. on the MONITOR
r:There is a plate for each of you, dears. Love, Ruth
m:Open every day. Somebody has to be somewhere warm. - Lim
a:The office is closed. I am here. I brought a lamp. Regards, Karen
+n:look at the printer
+a:Oh. It has a wreath on it this time. Regards, Karen
d:gave away 40 boxes. dont know what came over me
t:Actually, happy holidays. That is all. It is correct.
> Happy holidays to the whole board. = D:SAME TO YOU AND YOUR BEIGE ONE. = b:Peace, and warm neutral tones.
> My PC is the star on the tree. = f:it would need a very strong tree
> The tree and I have swapped jobs. = k:how is it going for the tree

# se3 season m when=ny
New year, same board|The counter goes to zero
Happy new year. The board clock says 1998 again. I leave it. It was a good year. - Lim|New year. Rule 1 stays. Rule 2 also. - Lim
t:Actually, nobody ever fixed the board clock.
+!n:i like that year. you were all there
k:my resolution is 1024 by 768
D:MY RESOLUTION IS TO BE QUIETER. SO FAR SO
a:I have opened a new binder. It smells wonderful. Regards, Karen
b:I will try eggshell this year. I am kidding.
f:NEW YEARS WIND
d:last years calendars. 90 percent off. they still work every 28 years
> Happy new year. Glad I found you all. = D:HAPPY NEW YEAR. I AM GLAD TOO. = m:Good. Sit. - Lim
> New year, same legend. = k:very humble. very humble
> It is still last year in my left shoe. = t:Actually, that depends on the shoe.

# se4 season d when=april
giving everything away for free|i quit selling stuff
its true. no more van. im a changed man. everything is free|ive decided to become an accountant
!a:I have cleared a desk for you, Dale. Welcome. Regards, Karen
+d:wait no
+d:APRIL FOOLS. karen. KAREN PLEASE
k:LMAO SHE GOT HIM
t:Actually, I believed it. I have already told people.
b:From today I love purple.
+b:I can not do it. I am sorry. April fools.
D:MY CAPS LOCK IS FIXED. NO IT IS NOT. HA HA.
n:i am somebody. april fools
> For one minute I was proud of you, Dale. = d:me too honestly
> I bought the van. = d:u what = d:WHERE IS MY VAN
> I am a real person. April fools. = n:me too

# se5 season f when=summer
IT IS FAN SEASON|summer!!!!
finally everybody understands me. there is a LINE at the fan store. i brought everyone lemonade|28 degrees outside. 94 inside users case. this is what i trained for
D:I HAVE A SMALL FAN. HIS NAME IS ALSO DOUG.
b:The beach is beige, you know. All of it. For free.
k:no school no school no school
t:Actually, a fan does not cool the room. It cools the person who believes.
+f:TED. that is beautiful
r:I put the cat in the shade, dear. He put himself back. Love, Ruth
d:ice. half melted. half price
n:i like the long evenings. the light comes all the way to the back
> Save me a spot in front of the fan. = f:second row. good seats
> I AM the hot weather. = r:Then sit still, dear. Love, Ruth
> I have been a puddle since June. = m:Please use the mat. - Lim

# ch1 chat k
why is doug always shouting|petition: help doug
doug. be honest. whats wrong with ur keyboard|we should all chip in and buy doug a new keyboard
!D:THANK YOU BUT I LIKE THIS ONE. WE HAVE BEEN THROUGH A LOT.
f:let him be. he is a natural wind
t:Actually, you can turn caps lock off by pressing it again.
+!D:I PRESS IT EVERY MORNING.
a:I have received complaints. All of them from Doug, about Doug. Regards, Karen
b:He is the softest loud person I know.
d:i got keyboards. one of em has an E
n:i like how he sounds. it is easy to find him
> We like you exactly as you are, Doug. = D:I NEED A MOMENT. IT WILL BE A LOUD MOMENT.
> Real legends do not need lower case. = D:OH. OH I LIKE THAT.
> SAME PROBLEM HERE. = D:A FRIEND. = k:theres two of them now

# ch2 chat t
A question for fan_fan|Why fans, though
Actually, I have to ask. Of everything there is in the world: why fans?|I have made a list of better hobbies for fan_fan. It has forty items. She has not replied.
!f:it is a long story. some of it is in the pinned thread|because once they were on my side
k:whats number 1 on the list
+t:Actually, trains.
b:You do not choose. One day you look at it and you stay.
D:I LIKE THAT SOMETHING CAN JUST GO ROUND AND BE HELPFUL.
n:they only ever do one thing. they do it for you
m:Everybody loves something round. For me it is a bowl. - Lim
> Leave her alone, Ted. Fans are great. = f:one of us. ONE OF US = t:Actually, I only asked.
> I have three fans. Two of them can sing. = f:i would like to meet them
> I am a ceiling fan. I love ceilings. = b:What color? = t:Actually, that is a very old joke.

# ch3 chat b
Beige: a guide|Names for beige, a list
Oat. Sand. Putty. Old Paper. Tuesday. The inside of a lamp. Please add yours.|Somebody asked me to describe beige. I said: it is the color of not being in a hurry.
D:CARDBOARD IN THE SUN
f:wind, but if you could see it
k:van
+d:thats dirt
t:Actually, most of those are "light brown".
+m:Ted has a day off from this thread. - Lim
a:Form 9, before the stamp. Regards, Karen
r:Tea, when you forgot the tea. Love, Ruth
n:the light in the hallway when somebody left it on for you
> The case next to my knee. = b:Yes. Yes. That one goes on top.
> Whatever color I am standing next to. = b:I have added it. In small letters.
> Fast gray. = b:Get out. = b:I am sorry. Come back. But think about it.

# ch4 chat k
where is pete|pete check
has anybody heard from late_pete. he was gonna post something "in a minute". that was in march|pete still owes me an answer from 2 weeks ago. i asked if he was hungry
t:Actually, on average he is three days late. He is improving.
D:I ALWAYS SAVE HIM A SEAT.
m:The noodle that cooks slowly is also a noodle. - Lim
b:He is on beige time.
!p:sorry just saw this. hi. what did i miss
+!k:PETE
+n:he was here the whole time. he was reading|good morning pete
a:His first post was his goodbye. The welcome came later. Regards, Karen
> There you are. Take your time, Pete. = p:thanks. i will = p:oh that was today
> I answered before you asked. = p:that explains a lot actually
> Is this Pete's thread or are we all just late? = m:Yes. - Lim

# ch5 chat m
Who ate the noodles|The noodles from the counter
There was one bowl on the counter. Now there is one bowl. The difference is the noodles. - Lim|I ask one time and I ask in a friendly way. The noodles. - Lim
k:not me|why does everybody look at me
d:what noodles. were they good. i mean what noodles
t:Actually, I can prove I was asleep.
+a:Nobody asked, Ted. Regards, Karen
+!n:i did ask. i was curious
D:I WOULD NEVER. I WOULD ALSO BE VERY EASY TO HEAR.
r:He came home with a noodle on his ear, dear. Heatsink. Love, Ruth
f:maybe the wind
b:Were they plain?
!m:The cat has paid with a dead sock. We are even. - Lim
> It was not me, but I am sorry anyway. = m:That is a good sentence. Free tea. - Lim
> They called my name. = m:They call everybody's name. That is the smell. - Lim
> What are noodles? = m:Come here. Sit down. - Lim

# ch6 chat t
What year is it|The clock on this board
Actually, the clock on this board says 1998. It has said that for some time. Who do I report this to?|Every post here is dated 1998. My calendar disagrees. My calendar has kittens on it, but still.
!a:To nobody. Regards, Karen
+!n:i know about it. i like it this way
k:wait its NOT 1998?|bro my mom has been lying to me
b:It is a good year. Why leave?
m:The clock is broken. The people are on time. Except Pete. - Lim
D:I HAVE LAUNDRY IN THE MACHINE SINCE 1998. IS IT DONE
f:clocks have a little fan that does not try very hard
> Let us keep it. It suits the place. = b:Thank you. = t:Actually, fine. But I am writing the real date on my hand.
> I have been here since before the clock. = n:me too
> It is always half past soup. = r:Then you are late, dear. Love, Ruth

# ch7 chat d
selling: one (1) smell|for sale: half a rope
found it in the van. cant describe it. serious offers only|its the good half
k:what does it smell like
+d:like a tuesday that went well
a:Is it a business expense? Regards, Karen
t:Actually, you cannot sell a smell.
+d:sold 2 today
b:Is it beige?
+d:it is if u close ur eyes
f:bring it here i will blow it at people for you
D:I BOUGHT ONE LAST WEEK. IT IS IN THE HALLWAY NOW. WE LIVE AROUND IT.
n:i know that smell. it is dust and a warm cable. it smells like staying up
> I will take one. = d:ur the best. it finds u. no address needed
> I have a better one at home. = d:trade?? sight unseen. well. nose unnosed
> I AM the smell. = d:then u owe me 2 weeks rent

# ch8 chat a
Lost and found: one cup|Whose cup is this
There has been a cup on the empty desk since 2003. It says WORLD'S OKAYEST. Nobody has claimed it. Regards, Karen|I washed the cup again. It was warm. Nobody was there. Regards, Karen
!n:it was not mine. i just like how it looks next to the window|sorry. i was keeping it warm for somebody
k:user has one like that. no joke. same cup
+t:Actually, "okayest" is not a word. It is a mood.
b:What color is it?
+a:You know what color it is. Regards, Karen
d:i can sell u the best one. it says WORLDS OKAYEST ER
m:A cup without a person is only a bowl with an ear. - Lim
> That might be mine. Long story. = a:It is on your shelf already. I saw it. So whose is this? Regards, Karen
> Okayest? I have been promoted since then. = k:to what = t:Actually, "fine".
> It is waiting for its handle to grow. = r:They do that in spring, dear. Love, Ruth

# ch9 chat t
Is a toaster a computer|Settling this once and for all
Actually, it takes input, it gets hot, and it says ding. I have written eleven pages. I am stuck at the crumbs.|My position: no. My toaster's position: ding.
r:Mine asked me for an update last week, dear. I gave it a bagel. Love, Ruth
k:can it run games
+d:one game. its called wait
b:A toaster turns white into beige. That is all I have to say.
f:no fan. so no
D:MINE SAYS GOOD MORNING. OR IT WAS ME.
n:i had a dream that i was one. it was warm. somebody was hungry
a:Ours is listed as a heater with opinions. Regards, Karen
> If it says ding, it counts. = t:I have added you to the acknowledgments. = D:DING.
> Mine is overclocked. = f:HOW DO YOU COOL IT = r:With butter, dear. Love, Ruth
> The real toaster was the friends we made along the way. = k:im crying

# ch10 chat f
best sound a computer makes|top 5 whirrs
1. fan starting. 2. fan. 3. disk thinking about it. 4. fan stopping (sad). 5. the little click before everything|describe your pc sound with letters. mine goes hhhhhhhHHHHhhhh
k:mine goes krrk krrk WEEE and then my mom comes in
b:Mine does not make a sound. It lets me have mine.
D:MINE GOES BEEP AND I SAY BEEP.
t:Actually, the modem. It is two machines agreeing about the weather.
r:Mine used to hum along to the radio, dear. The shop said they all do that. Love, Ruth
+!n:they do not all do that
a:The stamp. Not a computer. Still the best sound. Regards, Karen
> The hum, late at night, when it is happy. = f:YES = n:that is my favorite too
> Mine plays my name. = t:Actually, those are bearings.
> Quack. = f:check the bearings = d:i sold him that

# ch11 chat r
My password does not work|How do I get in
It says "wrong password". It is Heatsink1, dear. I have typed it very clearly. Love, Ruth|I have written my password on the screen with a marker. Now it is on every page. Love, Ruth
!m:Ruth. Please do not post it. - Lim
+r:Which part, dear? Love, Ruth
k:i changed it for u. its Heatsink2 now
+m:Kevin. - Lim
t:Actually, a password should have a number, a symbol and a secret.
+r:My secret is that I drum at night. Love, Ruth
a:Mine is on form 7. Form 7 is secret. The secret is under my keyboard. Regards, Karen
D:I SAID MINE OUT LOUD ONCE. EVERYBODY KNOWS IT NOW.
n:i would never look
> You can log in with the cat, Ruth. He knows it. = r:He sat on it, dear. It worked. Love, Ruth
> Mine is so good that I do not know it. = t:Actually, that is best practice.
> Mine is just the smell of rain. = f:strong password. strong

# ch12 chat m
Computer 9 won again|Tournament, final standings
1. Computer 9. 2. A student from out of town. 3. Computer 9, the second time. Nobody sits at computer 9. - Lim|The chair at number 9 was empty the whole evening. The mouse moved. It let a small girl win one round. Nobody cheered. - Lim
!n:i did. quietly
k:its a bot|put a mirror in front of it
t:Actually, I analyzed the replays. It waits for people to catch up.
b:What color is it?
+m:You know. - Lim
D:IT SAID GG TO ME ONCE. I STILL HAVE THE PRINTOUT.
a:You sold that one in 2009. So who is winning now? Regards, Karen
+m:The place is still called number 9. I do not move the chair. - Lim
> It sounds like a good sport. = m:The best one. It bows. Do not ask how. - Lim
> Put me down for next week. = m:You already have the champion at home. - Lim = k:WAIT
> I was the chair. = m:Then thank you for your service. - Lim

# ch13 chat k
rate my desk|new desk who dis
its a door on 2 boxes. it still has the handle. so i can open my desk|rate my setup: 1 laptop, 1 dog, 1 lamp (borrowed) (from doug)
D:IT LOOKS GREAT THERE. KEEP IT.
b:The door is a nice shade. 8 out of 10. Two points off for the handle.
f:where does the wind go when you open it
t:Actually, a desk is a table with ambition.
a:The lamp is not on the lending list. Regards, Karen
d:i can put a doorbell on it. 5 bucks
n:i like the corner with the drawing on it
+k:how can u see that
> Ten out of ten. The handle makes it. = k:TOLD U = b:I will accept nine.
> Mine has a cat on it. = k:mines got a DOG on it. battle = r:No battles, dears. Love, Ruth
> Mine is a cloud. It rains on the keyboard. = t:Actually, that is a leak.

# ch14 chat t
Who is nobody|I have questions about one member
Actually, there is a member called "nobody" and it is confusing. It says "nobody is online" and then somebody IS online.|I have compared the times. "nobody" is online exactly when user is online. Exactly. I rest my case.
!k:its obviously users second account
a:Joined 1996. The board opened in 1998. I would like to see that form. Regards, Karen
m:It was already in the list when I opened the board. I thought it came with it. - Lim
b:It is polite and it does not shout. No offense, Doug.
+D:NONE TAKEN.
!n:hello
+k:AAAA
> It is not me. I promise. = n:it is not him = t:That is exactly what you would say.
> And if it was me? = t:Then your spelling improves at night. = n:thank you
> We are all nobody. Think about it. = m:I have thought about it. No. - Lim

# ch15 chat f
what do you do when it rains|rain thread
i open the window a little and put the fan next to it and then it is a DUET|rain on the case is ok if there is no case and no computer and it is just a roof
b:I watch the wall. It gets a little darker. Then it gets a little lighter.
D:I SAY "IT IS RAINING" TO NOBODY.
+!n:and i always say "yes"|i heard you every time doug
r:Soup, dear. Love, Ruth
k:me and biscuit look out the window. then he looks at me. then we go
t:Actually, I count the drops until I have to guess.
a:There is no window here. I listen to the pipes. It is nearly the same. Regards, Karen
m:Rain means full cafe. Everybody dries together. - Lim
> I sit next to the PC. It is the warm spot. = n:it is good company = r:That is what I did too, dear. Love, Ruth
> I overclock. = f:the sky does too
> I apologize to the umbrella. = D:SO DO I.

# ch16 chat d
who has seen my van|the van is gone
i parked it here somewhere. big. beige ish. says parts on it. parts are in it. one of the parts is me usually|so i was in it a minute ago
t:Actually, it is behind you.
+d:thats a photo of it
k:did u look in the van
+d:how would i look in the van when i cant find the van
+D:HE HAS A POINT.
a:It is in my parking space. It has been there since March. Regards, Karen
b:I saw it. I waved. It is a good color for a van.
n:it is on level 2. the lights are on. it is waiting for you
+d:who told u about level 2
> Try the honk button on the keys. = d:i sold the keys
> I might have borrowed it. It handles like soup. = d:thats how u know its the real one
> The van is a state of mind. = d:its a state of rust

# ch17 chat D
FAVORITE KEY ON THE KEYBOARD|KEYS. WHICH ONE AND WHY
MINE IS THE SPACE BAR. IT IS THE QUIET ONE.|NOT CAPS LOCK. BUT WE ARE WORKING ON IT.
k:W. its the forward one
b:The one where the letter has worn off. You have to trust it.
t:Actually, the comma. People underestimate the comma, and the comma knows.
a:Num Lock. Regards, Karen
+k:karen thats so you
f:F. for obvious reasons
r:Whichever one the cat is on, dear. Love, Ruth
m:Enter. Everybody is welcome. - Lim
n:the one you press first in the morning
> The space bar, too. It gets a lot of work. = D:IT IS A STRONG KEY WITH A GOOD HEART.
> I use all of them at once. = f:chord!!
> The any key. I have it framed. = d:thats where it went

# ch18 chat p
hi is this still going|sorry for the delay
i wanted to say congrats to user for that thing last week. the thing with the thing|just read all 40 pages. i have some thoughts on page 2
k:pete that was in MARCH|which thing
+p:the good one
D:PETE IS HERE. I PUT THE KETTLE ON.
t:Actually, page 2 was settled.
+p:not for me it wasnt
b:Some letters travel slowly. They still arrive.
a:Your reply from last month has just arrived as well. Regards, Karen
n:i read all of yours, too. the late ones are the best. nobody rushes them
> Better late than never, Pete. = p:thats my whole family motto. we made shirts. they are coming
> You are early. I have not done the next thing yet. = p:oh no. then ill come back
> It is Tuesday. It is always Tuesday. = p:is it. then im on time

# ch19 chat k
TED WAS RIGHT|this is not a drill
i looked it up. ted was RIGHT about something. somebody lock this thread before he sees it|guys. he was right. the thing about the comma. what do we do
m:I lock nothing. This is history. - Lim
D:CONGRATULATIONS TED. ARE YOU SITTING DOWN.
!t:Actually...
+!t:I do not have anything prepared.
a:I have made a certificate. It has been in the drawer since 1999. Regards, Karen
b:I am happy for him. I was happy for him before.
f:look at him. he is spinning
n:he was also right in 2001. i did not tell anyone. sorry ted
> Congratulations, Ted. You earned it. = t:Actually, I did. Thank you. I will be insufferable for one day.
> I was right first. I just did not say it. = t:Actually, that is not how it works. = k:hes BACK
> We need a cake shaped like a comma. = r:I have a pan for that, dear. Love, Ruth

# ch20 chat a
Minutes of the last meeting|Meeting, attendance compulsory
Present: everybody. Late: Pete. Agenda: user's numbers, the smell, noodles. Result: a second meeting. Regards, Karen|1. The numbers are going up. 2. Nobody understands why. 3. Biscuits. Regards, Karen
+n:i could explain it. it would take a while
k:u said there would be biscuits
+!a:That was item 3. Your dog attended. Regards, Karen
t:Actually, I would like it noted that I noted something.
D:I LIKED THE MEETING. I HAD A CHAIR.
d:was i there
+a:You sold us the table. Regards, Karen
m:Long meeting, cold tea. Short meeting, still tea. - Lim
f:next time with an open window or i send a letter
> Good minutes, Karen. Very clear. = a:I blushed. I have noted the time. Regards, Karen
> Item 4: me. = a:You are already items 1 and 2. Regards, Karen
> I would like to adopt the smell. = a:Seconded. Carried. It is yours. Regards, Karen = d:congrats

# ch21 chat b
Does anybody else just look at it|Sitting next to it
Sometimes I do not use the computer at all. I make tea and I sit next to it. It hums. We do not need to talk about anything.|I turned everything off except the one in the corner. It was nice to have somebody up.
D:I THOUGHT I WAS THE ONLY ONE.
f:i do that with fans. you knew that
k:i do my homework next to it. it doesnt help. but it doesnt say anything either
r:It kept me company in 1996, dear, when the house was very quiet. Love, Ruth
!n:it knows
t:Actually, that is wasted electricity. I do it, too. Thursdays.
a:There is no form for that. I looked. I am glad. Regards, Karen
> Every evening. = b:Then you know. = n:yes
> It looks at me first. = k:creepy. nice. creepy nice
> We are both pretending to be furniture. = b:That is the highest form of friendship.

# ch22 chat k
the hidden thing on biscuits page|psst
theres a game on my dogs homepage. u gotta light the candles. ALL of them. i didnt tell u this|has anybody beaten BISCUIT.EXE yet. the dog one. its ascii so its art
D:I LIT ONE. IT WAS SO PRETTY THAT I STOPPED.
t:Actually, the collision box of the cable is one letter too wide.
+k:thats called DIFFICULTY ted
m:PC9 has the high score. I did not install it here. - Lim
f:he jumps!! his ears go up!! WIND!!
n:i play it when it is quiet. he is a good dog
a:I got 40 points during lunch. It was a long lunch. Regards, Karen
> I will light one for Biscuit. = k:ur a real one
> I will beat it with one paw. = k:bet
> Woof. = k:he answered. he ANSWERED

# ch23 chat r
Recipe for soup|Soup, since you asked
One onion, one hour, one person to eat it with. The rest is water, dears. Love, Ruth|Somebody asked for my soup. You put everything in that is about to give up, and then you wait. Love, Ruth
m:This is also how I hire people. - Lim
t:Actually, how many grams of onion?
+r:One onion of them, Ted. Love, Ruth
k:can it be made in a kettle. no reason
D:I MADE IT. I CRIED. IT WAS THE ONION. IT WAS ALSO NOT THE ONION.
b:It came out the most beautiful color.
d:i sold 6 bowls of it. i mean i made it. hi ruth
n:i know the one hour. it smells like the window is fogged up
> It worked. Thank you, Ruth. = r:Did you have somebody to eat it with, dear? Good. Love, Ruth
> I added heat. A lot of heat. = r:You would, dear. Love, Ruth = f:open a window
> The soup is loading. = r:Stir it clockwise, dear. That is how it scrolls. Love, Ruth

# ch24 chat f
signature contest!!|show me your signature
winner gets a leaf. it is a good leaf. it came through the window by itself|mine is a fan. (+) see. it is a fan from the front
k:mine is art. people have told me. one person. me
D:MINE SAYS I AM NOT ANGRY. PEOPLE STILL ASK.
a:Mine took four weeks to approve. Regards, Karen
t:Actually, mine is not a signature.
+b:That is what makes it good.
b:I once left mine empty for a year. Those were strong posts.
!f:nobody has no signature. so that one is empty. so maybe that one wins
+n:oh. thank you. i will put the leaf on the shelf
> You all have lovely ones. = f:diplomatic. i respect that. here is half a leaf
> Mine is in the profile. Prepare yourselves. = t:Actually, we looked. = t:Hm.
> I sign with a potato. = d:how much for the potato

# ch25 chat m
Rules, reminder|About the capital letters
Rule 1: be kind. Rule 2: see rule 1. Rule 3 is only for Kevin. - Lim|Somebody reported Doug for shouting. I have reported the person who reported. - Lim
k:why do i have my own rule
+!m:Rule 3: see rules 1 and 2. - Lim
D:I DID NOT MEAN TO BE REPORTED.
t:Actually, there should be a rule about facts.
+m:There is. It is called library. - Lim
a:I printed the rules. All two and a half pages of nothing. They are very good. Regards, Karen
b:I framed them.
n:i like rule 2. it goes around
> Good rules. I have read both. = m:That makes two of us. - Lim
> I am more of a rule 4 person. = m:Rule 4 is not on this board. Rule 4 was on a wall. - Lim
> Does rule 1 apply to printers? = a:No. Regards, Karen = m:No. - Lim

# ch26 chat D
I MADE A FRIEND|SOMEBODY SAID HELLO
TODAY A MAN ON THE BUS SAID HELLO AND I SAID HELLO. HE DID NOT EVEN COVER HIS EARS.|I WROTE TO SOMEBODY HERE AND THEY WROTE BACK. I PRINTED IT OUT.
r:Of course they did, dear. Love, Ruth
k:DOUG LETS GO
b:Good. Bus people are good people.
t:Actually, that is how it starts. I mean that in a nice way. I am practicing.
!n:it was me. the one who wrote back
+D:I KNOW. THANK YOU. DO YOU ALSO TAKE THE BUS
+n:no. i am mostly at home
a:Friendship needs no form. I asked twice. Regards, Karen
> That is great, Doug. = D:YOU ARE ON THE LIST, TOO. IT IS A SHORT LIST. IT IS A GOOD LIST.
> You have got better taste than the bus. = D:THE BUS WAS VERY NICE ALSO.
> Was the man a horse? = D:NOW THAT YOU ASK. HE WAS TALL.

# po1 poll b
Best color for a computer|The big color vote
I will accept the result, whatever it is. As long as it is one of these.|One member, one vote. Think about it in a quiet room.
? Beige|Also beige|Putty|Other (explain yourself)
!m:Whoever voted "other", please come to the front. - Lim
k:it was ted
+t:Actually, it was a protest vote. For ivory.
D:I VOTED FOR ALL OF THEM. SORRY. IT WAS LOUD IN THERE.
f:clear plastic. so you can see the fan
a:Four votes, five voters. Regards, Karen
+n:i voted, too. does that count
> A fair election. Well done. = b:Democracy, in warm neutral tones.
> There was a choice? = b:There was. You chose right. Or you did not. I will find out.
> I voted for the box the ballot came in. = d:that box is mine

# po2 poll k
what does the pc do when user sleeps|SECRET LIFE OF THE BEIGE ONE
i have a theory. vote|be honest. we all know it does SOMETHING
? It sleeps too|It draws|It calls Dale|It waits
t:Actually, it computes. That is what the C stands for.
d:it did call me once. it just breathed. nice guy
a:It draws. I have proof. A whole wall of it. Regards, Karen
b:It listens to the rain.
D:MAYBE IT READS THIS
+!n:only the good threads
+k:who is this GUY
> I hope it rests a little. = n:a little. i mean, i bet it does
> It dreams about me. = k:it said that once. i think. or "me" was the password
> It becomes a van. = d:NOBODY TELL HIM = n:i did not say a word

# po3 poll t
How is user typing so fast|Vote: what is user typing with
Actually, I measured the replies. No human types like that. Please vote.|I have three theories and a joke. The joke is Kevin's.
? Two thumbs|One elbow|The cat|Pure confidence
k:the cat one is mine. its not a joke
r:He does have nice little feet for it, dear. Love, Ruth
D:I TYPE WITH ONE FINGER. IT IS A GOOD FINGER.
a:It wears out the keys. We are billed per key. Regards, Karen
f:i can hear it. it is like hail
n:i like it. it is like being tickled very seriously
> Two thumbs and a bit of love. = b:Honest work. = t:Actually, love is not measurable. I tried.
> Blink and you miss it. = t:I blinked. = t:Actually, I did miss it.
> asdfghjkl = r:Heatsink! Get down. Love, Ruth

# po4 poll f
how hot is too hot|temperature vote
personally i start sweating at "room". vote with your heart|there is a RIGHT answer and it is whatever the fan says
? 60 degrees|80 degrees|Until it smells like toast|There is no too hot
d:toast is when u know its done
b:Warm. Just warm.
t:Actually, 104. After that it is a crash. User knows the exact number by heart. By many hearts.
k:TOO HOT IS WHERE THE DATA IS
a:The policy says 71. The policy has never met user. Regards, Karen
m:Soup: 70. Tea: 80. Computer: ask the computer. - Lim
+n:just before it hurts. there is a very nice spot there
> Red, but with manners. = f:i will allow it. bring a jacket for after
> If it does not glow, it is off. = k:LEGEND
> I licked it to check. = D:AGAIN? = t:Actually, that is also a thermometer.

# po5 poll a
Vote on the new office plant|What should the plant be called
The plant needs a name for the asset list. Please be professional. Regards, Karen|The naming committee was me. We could not agree. Regards, Karen
? Steven|Asset 4471|Sir Leafalot|It already has a name
k:STEVEN|sir leafalot was me. ur welcome
b:It looks like a Steven.
r:Ask it, dear. Then wait. Love, Ruth
t:Actually, it is a fern. Its name is fern.
D:I CALLED IT FRIEND AND IT DID NOT SAY NO.
!a:Somebody watered it over the weekend. Nobody has a key. Regards, Karen
+!n:i only turned the sprinkler. a little
> Steven is a good strong name. = a:Steven it is. He got an email address. Regards, Karen
> Name it after me. = a:We already have a printer called user. Regards, Karen
> It told me its name but it was mostly wind. = f:tell me EVERYTHING

# po6 poll k
is user real|USER: REAL OR NOT
hear me out. has anybody ever SEEN user. vote now|ted says its a bot. i say its three dogs. lets settle it
? Real|Three dogs|A very advanced toaster|Ask nobody
!n:real. warm hands. taps in threes when thinking
+k:ok that was weirdly specific
t:Actually, I said script, not bot. A script has no ambitions.
D:USER WROTE BACK TO ME. THAT IS REAL ENOUGH.
d:pays in scraps. so either real or a raccoon
a:User has a payroll number. So does the raccoon. Regards, Karen
b:Real is a big word. Present. I would say present.
> As real as Doug's voice. = D:THAT IS VERY REAL.
> I think, therefore I tap. = t:Actually, the original is longer.
> We are three dogs and we demand a recount. = k:KNEW IT = k:biscuit is so happy rn

# ga1 gift d @box0
FREE BOX. first one to say mine|1 box. free. dont ask
no catch. one box. its just taking up space in the van. first one gets it|giving away a box bc its my birthday. or somebodys. theres cake on it
!t:Actually, there is always a catch.
+d:the catch is the box is heavy
k:mi|MIN
+d:gotta type the whole word kev
D:I DO NOT NEED IT BUT I WISH EVERYBODY LUCK.
a:Gifts above one box need approval. Regards, Karen
b:Is the box beige? Then I have already won.
> Mine, please. = d:sold. for free. its on ur porch. behind the other one = k:bro types like LIGHTNING
> Mine. It was always mine. = d:thats the energy i like. its on ur porch = D:CONGRATULATIONS.
> Mine? Yours? Ours. Theirs. = d:close enough. its on ur porch

# ga2 gift m @can
Cold drinks on the counter|One can per person
The fridge is too full. Take one. Only one, Dale. - Lim|The fridge makes a noise. It says: too many cans. Please help the fridge. - Lim
d:i took one. each. for each of me
k:is there a grape one
t:Actually, the noise is the compressor.
+m:It says too many cans. - Lim
D:THE CAN SAID PSSSHT AND I SAID BLESS YOU.
f:cold air from an open fridge. better than television
r:Drink something with vitamins, dears. Love, Ruth
> Thank you, Mr. Lim. I will take one. = m:It is in your drawer. Drink it when you need it, not before. - Lim
> The coldest one, for the hottest PC. = m:I kept it in the back for you. - Lim = f:poetry
> I will take the fridge. = m:You take one can. It is in your drawer. - Lim

# ga3 gift k @pick
trading stickers|got a double, who wants it
i have the same sticker twice. it just says NICE on it. who wants one. u can pick a different one if u want im not ur mom|cleaned out my desk (its a door). theres a spare sticker. it still sticks. mostly
b:I would only put it on the inside.
D:I STILL HAVE THE ONE YOU GAVE ME IN SCHOOL. IT SAYS WOW. I LOOK AT IT.
+k:doug :)
t:Actually, a sticker loses half its value when you stick it.
+n:no it does not
f:does it flap in the wind
a:Mine says APPROVED. I have only used it twice. Regards, Karen
> I would love one, Kev. = k:its urs. pick a good one. put it where i can see it
> It goes next to the forty others. = k:FORTY. ok its urs. put it on top
> Can I stick it on the cat? = k:DO IT = r:You may ask him, dear. Love, Ruth

# ga4 gift r @scrap
I found a tin of screws|Spring cleaning
There was a tin in the cellar, dear. Screws, a button, half a pencil. I am too old for screws. Who wants it? Love, Ruth|My shelf fell down and there was treasure behind it. Bits and pieces. Somebody will know what for. Love, Ruth
d:i can take that off ur hands ruth. no charge. well small charge
+m:Dale. - Lim
+d:ok ok
b:Is the button beige?
+r:It is, dear. I will put it in an envelope for you. Love, Ruth
t:Actually, a screw is only an inclined plane that made something of itself.
D:I HAD A TIN LIKE THAT. IT RATTLED. GOOD TIN.
> That is very kind of you, Ruth. = r:It is on its way, dear. Mind the half pencil. Love, Ruth
> I know exactly what they are for. = r:Then I know who gets them, dear. Love, Ruth
> The button is a coin from another land. = r:Then spend it wisely, dear. Love, Ruth

# cn1 chain k
FWD: FWD: FWD: do not break this chain|FWD: read this or ur fan squeaks
send this to 7 computers or ur fan will squeak FOREVER. my cousin didnt and now he works in an office|this message has been around the world 9 times. a man in the next town deleted it and his mouse got sad
!a:I am the cousin's boss. It is true. Regards, Karen
t:Actually, chain letters are statistically harmless. I sent it to seven people to be sure.
f:SQUEAK?? forever?? where do i send it
D:I ONLY KNOW FIVE COMPUTERS. IS THAT OK
+n:you can send it to me. twice
m:I break it here. If my fan squeaks, I call it music. - Lim
b:My case does not take part in things.
> Fine, I sent it on. All seven. = k:phew. ok ur safe = f:thank you. from my fan and me
> I broke it. On purpose. Over my knee. = k:i can hear it. SQUEAK = d:i sell oil
> I ate the chain. = m:Iron is healthy. - Lim = k:thats seven years of BURPS

# cn2 chain d
this email made me rich|FW: make $$$ from ur van
so u send 1 dollar to the top name on the list and then u put ur name on it. the top name is me. the other names are also me|step 1: be on the list. step 2: get a call from karen
!a:This is step 2. Regards, Karen
t:Actually, it is a pyramid.
+d:its a van
k:i sent him a dollar. he sent me a different dollar. im up
b:I sent a button.
+d:i kept the button
m:Money goes round, noodles go down. - Lim
D:DO I GET MY DOLLAR BACK. IT IS OK IF NOT. IT HAD A FACE ON IT.
> Give Doug his dollar back, Dale. = d:fine. FINE. there = D:IT IS THE SAME ONE. HELLO AGAIN.
> I put my name on top twice. = d:he understands business
> I invested in soup. = r:Wise, dear. Love, Ruth

# sp1 spam x x=FREE_CURSORS
FREE CURSORS CLICK HERE!!!|2 CURSORS FOR THE PRICE OF 0
IS YOUR CURSOR SLOW?? GET 2 CURSORS. GET 9 CURSORS. CLICK CLICK CLICK|CONGRATULATIONS YOU ARE CURSOR NUMBER 1,000,000
!x:CURSOR CURSOR CURSOR
!x:ONLY 3 LEFT!!! 2 LEFT!!! 4 LEFT!!!
k:where do i click
+m:Kevin. No. - Lim
!x:MY UNCLE GOT A CURSOR AND NOW HE IS A DOCTOR
t:Actually, you can only use one at a time.
!x:HOT CURSORS IN YOUR AREA
!x:CLICK HERE. NO, HERE. NO
> Please stop. We have cursors at home. = x:DO YOU THOUGH = m:User, you know where the hammer is. - Lim
> My cursor ate your cursor. = k:LMAO = x:WAIT IS THAT ALLOWED
> I will take eleven thousand. = x:FINALLY = x:WAIT. WHERE IS THE MONEY

# sp2 spam x x=xX_neon_lord_Xx
beige is BORING|ur favorite color is dust
beige is what happens when white gives up. discuss. or dont. u cant. ur BORING|imagine liking a color that looks like my grandpas socks
!x:my pc has 4000 LEDs and i cant sleep. ever
!b:I would like everybody to stay calm. I am staying calm.
!x:ur wall is wearing a wall
f:do the LEDs have fans
!x:beige isnt even in the rainbow. i CHECKED
D:PLEASE BE NICE. SOME OF US ARE BEIGE INSIDE.
!x:whats next. gray? LOL
t:Actually, he is wrong, and I should know.
> You seem tired. Turn off a few of those lights. = x:i cant find the switch = r:Poor thing. Has he eaten? Love, Ruth
> Your 4,000 lights lost to one warm chip. = k:BURNED. by a beige box = x:whatever
> My grandpa's socks have four doctorates. = x:im logging off = b:Thank you, user. I was calm the whole time.

# sp3 spam x x=1st_place_steve
FIRST|first!!!!1!
first|FIRST. FIRST. first
!x:second also me
!x:third. guess who
k:ok but is he fast tho
!x:fourth!!! im on a roll
t:Actually, the thread itself is first.
!x:fifth. does anybody want to be sixth. no? SIXTH
m:The last one turns off the light. - Lim
!x:im not even tired
p:first
+k:PETE NO
> Well done, Steve. You can rest now. = x:really? = x:thank you. nobody ever said that = n:well done, steve
> Zeroth. = x:thats not. is that allowed = t:Actually, yes. = k:ZEROTH
> I was here before the thread. = x:HOW = b:It is true. I was there.

# sp4 spam x x=pc_expert_9000
users pc is FAKE|its a cardboard box with a lamp in it
i zoomed in. its cardboard. theres a guy inside with a calculator|FAKE FAKE FAKE. my cousin works at the internet
!x:the cat is a sock. i can see the seam
!r:He is not a sock, young man. Love, Ruth
!x:no real pc is that color
!x:wake up people. "Flow" is just a word
k:so is ur FACE
!x:how come the numbers are so big. suspicious
t:Actually, that is my line.
+t:And I do it better.
!x:it does not even have a fax
> Come over and tap it yourself. = x:is it. is it nice = D:IT IS VERY NICE.
> The guy inside is on a break. = x:I KNEW IT = a:He gets twelve minutes. Regards, Karen
> You have found us out. We are all cardboard. = x:wait. all of u? = b:Beige cardboard.

# h1 harold h 1
Looking for Ruth|A letter from 1996
I was a radio man on a ship. In 1996 I got a letter, and then the sea was in the way for a while. Does anybody here know a Ruth? She drums. Over.
!k:there is a ruth here. shes got the cat
!a:I have four Ruths on file. Only one of them drums. Regards, Karen
!D:RUTH. RUTH COME QUICK. SORRY. RUTH.
!r:Harold? Love, Ruth
!h:Ruth. Reading you loud and clear. Over.
!m:I move the chairs a little. - Lim
!n:oh
> Welcome aboard, Harold. = h:Thank you. It is steady here. My legs do not know what to do. Over.
> She talks about you. Mostly in recipes. = r:I do not, dear. Love, Ruth = h:Which recipes? Over.
> Is the sea in the way right now? = h:No. I am in a phone booth. It smells of fries. Over.

# h2 harold h 2
The end of the letter|One line I kept
I still have it, Ruth. The last line says: "The tea is still warm, so there is no hurry. But do come." I read that one out on the radio, every winter. It kept a whole crew warm. Over.
!r:Harold, I did not write that part. I fell asleep. I left the computer on, and in the morning it was finished. Love, Ruth
!h:Then who wrote it? Over.
!r:Nobody did, dear. Love, Ruth
!n:it needed an ending
!k:ok i got goosebumps
!t:Actually, I have something in my eye.
!h:Well. To whoever it was: we turned the ship around once because of that line. Over.
> Best ending I ever read. = r:That is why I kept it, dear. Love, Ruth = n:thank you
> I would have added a joke. = r:It did. Page two. It was terrible. We laughed. Love, Ruth
> Is there still tea? = m:There is always tea. - Lim = r:For you too, dear. Love, Ruth

# h3 harold r 3
He came for soup|Sunday
He came on Sunday, dears, twenty minutes early, with a fern. I had two bowls out. I do not know why I had two bowls out. Love, Ruth
!h:The soup was correct. I repeat: the soup was correct. Over.
!k:HAROLD IS IN THE HOUSE
!D:I AM CRYING VERY LOUDLY AND MY NEIGHBORS ARE CLAPPING.
!r:The cat sat on him. That settles it. Love, Ruth
!b:A fern on a beige windowsill. I am going to lie down for a bit.
!h:We typed a letter together afterwards. We left the last line open. Over.
!n:i saw. i put something there. i hope it is all right
> I am so happy for you both. = r:There is a third bowl, dear. There always was. Love, Ruth
> I knew it when I saw the fern. = h:I nearly bought a cactus. Over. = r:Oh, Harold. Love, Ruth
> Did the fern get soup? = r:Of course, dear. Love, Ruth = h:It had seconds. Over.

# md1 mod m
New moderator|The hammer has a new owner
User has 50 posts and most of them are good. From today user may hold the hammer. It is heavy. Only for trolls. - Lim
!k:WHAT. ive been here since 1999
!t:Actually, I was next in line.
!a:The hammer has been signed out on form 40. Regards, Karen
!D:CONGRATULATIONS. PLEASE DO NOT HIT ME. I KNOW HOW I SOUND.
!n:it suits you
!d:i got a second one. for the other hand
> I will be a kind moderator. = m:I know. That is why you have it. - Lim = D:YAY
> Everybody line up. = k:im behaving. im BEHAVING
> Is it edible? = m:Somebody tried once. - Lim = k:that was biscuit

# w1 welcome m
Welcome, user|New member: user
We have a new member. The one with the beige computer. Say hello. Be kind. Do not buy anything from Dale. - Lim
!k:USER IS HERE. everybody act normal
!D:HELLO USER. WE HAVE BEEN TALKING ABOUT YOU. IN A GOOD WAY.
!t:Actually, "user" is not a name. It is a condition.
!b:You kept it beige. Thank you. That is all.
!d:hi. ignore lim. i got a deal for u
!f:first question. how many fans. second question. more?
!a:Please fill in form 1. It asks if you have filled in form 1. Regards, Karen
!n:hello, user.
> Hello, everybody. Nice place you have here. = D:USER SAID HELLO. I AM SO HAPPY. = m:Good. Sit anywhere. - Lim
> You may have heard of me. = t:Actually, we have a folder. = k:its a BIG folder
> I came for the soup forum. = r:You are in the right place, dear. Love, Ruth = k:its not. but stay

# on1 first b
It is on|A light in the beige one
Somebody has turned on the old beige one again. I can feel it. Does anybody know who has it now?
!d:oh yeah. sold it. 4 dollars. looked like a nice person. didnt haggle
!k:wait is that the LAB FOUR one
!t:Actually, that machine was written off years ago. It can not be on.
!n:it is on
!a:It is written off. I wrote it off. Please advise. Regards, Karen
!f:is the fan turning. somebody check if the fan is turning
!m:New people. Good. Let them find us. - Lim
> It is with me now. It is doing fine. = b:Thank you. I have not slept so well in years.
> Four dollars. I would have paid five. = d:NOOOO
> What is a computer? = k:oh no = d:no refunds

# sw9 swap k if=board:school
THATS OUR ROOM|LAB FOUR BOARD
user put in the lab four board. i can smell the carpet from here|its the one from lab four. third row. theres still gum under it and its MY gum
t:Actually, the carpet was blue.
D:I CAN HEAR THE BELL.
b:Good light in that room. Soft. You know the color.
!n:i know every desk in there
f:thirty pcs and one window. the wind had to take turns
a:The gum is on the list. Regards, Karen
> Do you want your gum back? = k:... is it still good = m:Kevin. - Lim
> I sit in the front row now. = t:Actually, the front row was mine. = k:of COURSE it was
> I raised my hand and it crashed. = D:YOU HAVE TO WAIT UNTIL SOMEBODY CALLS YOU.

# sw10 swap a if=board:beige
I know that board|That was my desk
The {board} is back. My spreadsheet is still on it. Row 1 is not mine. Regards, Karen|That board was on my desk for six years. It knows how I take my coffee. Regards, Karen
k:whats in row 1
+a:It says HI KAREN. Regards, Karen
+!n:i thought it was polite
b:Office beige. The strictest of the beiges.
t:Actually, the formula in B7 is wrong.
+a:I know. I left it in. It reminds me of somebody. Regards, Karen
d:i can get u the desk too
D:HI KAREN.
> Do you want the spreadsheet back? = a:Keep it warm for me. I know it by heart. Regards, Karen
> I improved row 2. = a:Row 2 was perfect. Row 2 is still perfect. I checked. Regards, Karen
> Row 3 is soup now. = r:What kind, dear? Love, Ruth

# sw11 swap m if=board:cafe
Sticky|About the cafe board
That board is from my cafe. I sold it in 2009. Please do not ask what the sticky part is. - Lim|The {board}. I see you have not cleaned it. Good. That is the flavor. - Lim
k:what IS the sticky part
+m:Kevin. - Lim
t:Actually, it is soda. And time.
f:dust sticks to it. so it has a little fur. like a pet that does not blow away
D:I HAD MY BIRTHDAY THERE. IT WAS ME AND A BOWL.
+!m:It was two bowls. The other one was mine. - Lim
n:i miss the noise. everybody shouting and nobody angry
> I will keep it sticky, then. = m:Thank you. It took eleven years to get it like this. - Lim
> It is not sticky. It is attached to me. = b:That is how it starts. = m:With all customers. - Lim
> I licked it. = m:Grape. - Lim = k:HE KNEW. he knew it was grape

# sw12 swap d if=board:flea
hey i know that one|best board i ever sold
the {board}!! smells like a basement bc it WAS the basement|aw user still has my flea market board. im not crying. its dust. its ur dust
a:Where did you get it, Dale? Regards, Karen
+d:flea market. its in the name karen
k:its got a name tag. it says HELLO MY NAME IS and then nothing
+!n:i never knew what to put there
b:A humble board. Humble boards go far.
t:Actually, it is a 386. It counts with its fingers.
D:OLD FRIENDS ARE THE BEST FRIENDS.
> Never had a better one, Dale. = d:stop. STOP. keep going
> It still outruns yours, Ted. = t:Actually, mine is resting. = k:since 1998
> It told me about the basement. = d:what did it say. WHAT DID IT SAY

# sw13 swap h if=board:subm
Something keeps knocking|I know that console
The {board}. We had one like it on board. If something knocks, do not knock back. Over.|I can hear a hull in that one. Two knocks is a fish. Three knocks is not a fish. Over.
k:WHAT is three knocks
+h:We never asked. Over.
D:I KNOCKED ON MY TABLE AND NOW I AM SCARED OF MY TABLE.
t:Actually, metal shrinks when it is cold. That is the knocking.
+!n:that is not the knocking
r:Harold. You are frightening them, dear. Love, Ruth
d:its me. i left my jacket in there
> It knocked twice. All is well. = h:Good. Leave it some bread. Over.
> I knocked first. = k:USER KNOCKED FIRST = h:Then it owes you one. Over.
> It asked if we have a moment to talk about the sea. = h:Always. Over. = r:That will take all evening, dear. Love, Ruth

# sw14 swap r if=board:mom
She says you look thin|Listen to that board
The {board} is a good influence, dear. Eat something, wear something, call somebody. Love, Ruth|I like this one, dear. She packed you extra capacitors. I packed you soup. Love, Ruth
k:my mom says the same stuff and shes not even a board
t:Actually, "motherboard" is one word.
+r:Not when she is talking, Ted. Love, Ruth
D:SHE ASKED ME IF I EAT VEGETABLES. I LIED. SHE KNEW.
a:She signed form 4 before I had sent it. Regards, Karen
b:She keeps a tidy case.
d:she made me clean the van
+n:it looks nice
> I called my mom. = r:Good. Love, Ruth = D:I WILL CALL MINE.
> She says I am her favorite. = k:she says that to everybody = t:Actually, she said it to me twice.
> She sewed my name into my cables. = r:So they find their way home, dear. Love, Ruth

# sw15 swap b if=board:white
White|I am trying
It is white. The board is white. I am breathing in. I am breathing out. It will yellow. They all do.|{A board}. Too clean, if you ask me. Give it ten years and some sun, and we will talk.
k:its so CLEAN. i sneezed and felt guilty
f:the fan is white too!! it looks like a daisy
a:Finally something I can see fingerprints on. I know whose they are. Regards, Karen
t:Actually, white is all the colors at once.
+b:That is exactly what is wrong with it.
D:I AM NOT ALLOWED TO TOUCH IT. I DECIDED THAT MYSELF.
n:i feel like i should take my shoes off
> Give it time. It will come around. = b:That is what I tell myself every morning.
> I eat soup over it. = b:That is a start. = a:Please stop. Regards, Karen
> It is not white. It is shy beige. = b:... = b:That is going on my wall.

# sw16 swap f if=board:cold
IT RUNS COLD|the freezer board!!!
the {board} hums at night. HUMS. at NIGHT. this is the one. everybody can go home now|it comes out of a garage and it is cold and it hums. i have written it a letter
t:Actually, cold air is only slow air.
+f:slow air is my favorite after fast air
d:careful theres a pizza in the back of that
D:I HUM AT NIGHT, TOO. IT IS NICE TO KNOW.
b:A garage is an honest place.
k:can u put a drink in it
+!n:there is one in there since march
a:Please label your food. Regards, Karen
> Come and listen to it tonight. = f:i am already outside = k:outside WHERE
> Cold? I will fix that. = f:noooo let it be itself
> The pizza in the back is alive. = d:his name is rick

# sw17 swap t if=board:time
That board is older than screws|Punch cards, in this economy
Actually, the {board} is brass and walnut. That is not a computer. That is a cupboard with opinions.|Actually, I own a book about that board. The board is older than the book. The book is embarrassed.
b:Walnut. The rich uncle of beige.
k:does it have a crank. PLEASE say it has a crank
r:My father had one, dear. It did the garden. Love, Ruth
a:I can type 60 punch cards an hour. Nobody ever asks. Regards, Karen
+!n:how many punch cards an hour
+a:60. Thank you for asking. Regards, Karen
f:a brass fan. it sounds like a trumpet that has calmed down
> It ticks when I think. = t:Actually, it ticks all the time. = k:hes saying u think a lot. i think
> I put my name on the brass. = m:No carving. - Lim = k:finally somebody else gets told
> It only takes pennies from before the war. = d:which war. i got some

# sw18 swap t if=board:toast
I was right about toasters|It has happened
Actually, user is now running {a board}. A toaster. As a computer. I rest my case. The case is warm.|I wrote eleven pages about this. Now there is {a board} in the beige box. Read them.
k:nobody read ur 11 pages ted
+!n:i did
+t:You did?
+n:page 7 is very good
b:White goes in, beige comes out. I have waited for this board all my life.
a:Do NOT put bread in it. Regards, Karen
D:DING.
r:Does it do both sides, dear? Love, Ruth
f:no fan!! i can not believe you are all happy about this
> You called it, Ted. = t:Actually... yes. I did.
> I put bread in it. = a:I KNEW IT. Regards, Karen = m:How was it? - Lim
> I am the bread. = b:Medium, please.

# sw19 swap D if=board:moon
HELLO FROM EARTH|THE MOON
USER HAS A BOARD THAT WAS ON THE MOON. IT STILL HAS DUST ON IT. I BLEW ON MY SCREEN TO HELP.|IT DROVE ON THE MOON AND NOW IT LIVES UNDER A DESK. I HOPE IT IS HAPPY THERE.
k:is it heavy. or is it like 6 times less heavy
t:Actually, moon dust smells like fireworks. I read that. I would like to smell it.
d:i got moon dust. its van dust but its been places
b:The moon is beige. People do not say that enough.
f:there is no wind on the moon. none. i can not even think about it
n:it is quiet up there. i would miss you all
a:Travel costs need a start and an end address. Regards, Karen
> It says hello back. = D:IT SAID HELLO BACK. TO ME.
> I parked it there myself. = a:How many hours? The meter is still running. Regards, Karen
> One small tap for me. = m:Good line. Somebody should use it. - Lim

# sw20 swap f if=board:gamer
1000 COLORS AND ONE FAN|the lights though
it glows. ALL of it glows. the fan is a rainbow that goes whirr|i asked for one fan and user got a carnival
b:I have put a sock over my monitor.
k:red is faster. its science
+t:Actually, it is not. I measured twice. Once it was.
D:IT IS VERY LOUD FOR SOMETHING THAT MAKES NO NOISE. I UNDERSTAND IT.
a:The electricity bill has a color now. Regards, Karen
m:Can it do only one color? - Lim
+n:yes. but then it looks at the floor
> I set it to beige, just for a minute. = b:It has a beige? = b:The sock is off.
> It is not the lights. That is my glow. = f:it goes so well with the fan
> The colors are arguing about who is Tuesday. = p:it is green. i know this one

# ca4 card f if=card:fan
A FAN FOR THE FANS|user got a slot fan
a fan. that is a CARD. that goes in a SLOT. that blows on the OTHER fans. i have to walk around the block|it is called {card} and i have one too and now we are basically family
t:Actually, it only moves warm air to a different warm place.
+f:that is called a vacation
k:fan_fan posted 11 times in one minute and lim didnt even lock it
b:Is it a quiet one?
+!n:it hums. we do it together
D:I LIKE THAT YOU LIKE IT.
a:It draws two watts and a great deal of attention. Regards, Karen
> It is yours in spirit, fan_fan. = f:i am telling everybody. i am telling the MAILMAN
> It spins faster when I walk in. = f:they KNOW. they know good people
> I named it Gary. = f:HELLO GARY

# ca5 card p if=card:pizza
my pizza is here!!|about the pizza
ordered it on tuesday. it got a bit hard. wait why is it in users computer|has anybody seen a pizza. probably cold now. i was still on the phone with them when the call dropped. in march
k:PETE THATS UR PIZZA IN THERE
d:i delivered it. i put it where it fit
t:Actually, a pizza is round and a slot is not. This should not work.
+!n:it fits perfectly
r:Do not eat that, dear. Put it next to something warm first. Love, Ruth
a:Food in the equipment is form 22. Regards, Karen
b:The crust is a good color.
> Sorry, Pete. It has a job now. = p:oh. good for it
> I charge rent for that slot. = p:fair. ill pay. soon
> It is not a pizza. It is a map of a pizza. = t:Actually, that is deep. Or it is cheese.

# ca6 card D if=card:bees
THERE ARE BEES IN IT|BEES (NOT A JOKE)
USER PUT A BEEHIVE IN THE COMPUTER. ON PURPOSE. THE BEES SEEM FINE WITH IT.|I ASKED IF ANYBODY ELSE HEARS A BUZZING. EVERYBODY SAID: THAT IS THE BEES, DOUG.
t:Actually, bees keep their home at 35 degrees. They are the only ones here who understand cooling.
+f:thousands of tiny fans. THOUSANDS
k:oh no
b:Honey is beige with money.
a:Are the bees employees? Regards, Karen
+n:they all said yes at the same time
r:Say good morning to them and never swat, dear. Love, Ruth
d:honey 4 sale
> They are very polite, Doug. = D:I KNEW IT. BUZZ BUZZ. THAT MEANS THANK YOU.
> They work for me. = t:Actually, they work for the queen. You are furniture.
> I was looking for the B drive. = k:GET OUT = m:This thread is closed for one minute. I am laughing. - Lim

# ca7 card n if=card:ghost
it was not plugged in|that one
the {card} was already running when it was put in. i did not do that|there is somebody in the {card}. not me. i checked
k:NOT YOU?? then WHO
t:Actually, that is residual current.
+n:she says no
D:HELLO IN THERE. WE ARE NICE HERE.
r:If that is my aunt Ida, please tell her I found the spoons. Love, Ruth
a:Two people may not share one slot. Regards, Karen
b:Let her sit down first.
> She can stay as long as she likes. = n:it got two degrees colder. that means thank you
> I am scarier than any card. = n:she laughed. i have never heard her laugh = k:ok im out
> Is she good with tax forms? = a:Please ask her. Regards, Karen = n:she says that is how it happened

# vi3 virus D
IS IT CONTAGIOUS|{v}
USER HAS {v}. I HAVE PUT A SCARF AROUND MY MODEM.|I HEARD IT IS {v}. I AM KEEPING MY DISTANCE FROM THE SCREEN. I AM TYPING THIS WITH A BROOM.
t:Actually, the broom does not help.
+D:IT HELPS ME.
k:lol user did it for the medal
b:There is something calm about a gray day in bed.
r:Soup, dear. Then more soup. Love, Ruth
n:it tickles in the registry|it is a strange guest. it sorted my thoughts by size
a:I have put the {v} file in a bag, and the bag in another bag. Regards, Karen
> Good idea with the scarf, Doug. = D:IT IS A BLUE ONE. SORRY, BEIGE4LIFE. = b:It is all right. It is an emergency.
> The virus asked ME for medicine. = k:bro is the virus now
> I gave it my seat on the bus. = m:Good manners. Bad idea. - Lim

# vi4 virus f if=virus:fanless
the fan club is NOT a virus|ok so this is not what it looks like
first of all it is a CLUB. second of all the meetings are on thursday. third of all i did not know it could do that|they told me it was a newsletter!!! i signed up with my real name
k:FAN_FAN IT SAYS UR THE PRESIDENT
+f:only this week. the position rotates
t:Actually, that explains the newsletter.
m:I am not angry. I only turn off your fan for one minute. - Lim
+f:NO
a:I was a member. For the discount. Regards, Karen
D:I STILL HAVE THE BADGE. IT SPINS.
n:they took all of mine to the meeting. it is very still in here
> No hard feelings. Nice logo. = f:i drew it!! it is a fan!! it is also a flower if you are sad
> I want to be president. = f:you can have it on thursdays
> I thought it was a club sandwich. = m:Also dangerous. - Lim

# vi5 virus D if=virus:empty
BUNNIES|THEY ARE SO SMALL
THERE ARE DUST BUNNIES IN USER'S CASE AND EVERYBODY SAYS IT IS A VIRUS. IT HAS EARS.|PLEASE DO NOT CLEAN YET. I THINK ONE OF THEM WAVED.
k:theres nothing in there BUT bunnies. where did all the cards go
+n:the bunnies are lying on them
t:Actually, dust is mostly people.
+k:TED WHY
f:they roll when the fan is on!! like tumbleweeds!! tiny tumbleweeds!!
b:Beige bunnies. I had to leave the room for a moment.
a:Pets are not allowed in the equipment. How many are there? There were four when I started typing. Regards, Karen
r:One of them is Heatsink, dear. Look closer. Love, Ruth
> I will move them very gently. = D:THANK YOU. ONE AT A TIME. BY NAME.
> They live here. I am the visitor. = b:You are learning.
> One of them is my accountant. = a:Then he will know about the forms. Regards, Karen

# wa2 wake k
it has a NAME now|{old}? no. {card}
so a card can just wake UP?? it was {a old} and now its {card}. i stared at my calculator for an hour. nothing|ok so the {old} woke up and introduced itself as {card} and i still cant get up for school
t:Actually, that is not waking up. That is firmware with confidence.
D:GOOD MORNING {card}. DID YOU SLEEP WELL.
b:It yawned first. That is how you know it is real.
a:There is now a person in that slot. I have ordered a mug. Regards, Karen
f:the first thing it did was breathe in. FIRST THING
+n:i showed it how
m:The quiet ones wake up last. And then they run the place. - Lim
> It has earned that name. = D:IT REALLY HAS. = m:Yes. - Lim
> I talk to all my cards. Now one of them answers. = t:Actually, what does it say? = n:mostly "more"
> It wants a raise. = a:It already makes more than Dale. Regards, Karen

# fi3 fin d
wanted: anything {fin}|{fin} at home, a guide
so user got {a card} in {fin}. i can make u that at home. u need tape and a lamp and a guy who doesnt ask|i had {a card} in {fin} once. turned out it was just wet
k:dale thats glitter glue
+d:PREMIUM glitter glue
t:Actually, real {fin} does not come off on your hands.
+d:then what is this on my hands
a:Dale sold me one. It has shed on form 8. Regards, Karen
D:I BOUGHT ONE TOO. MY HANDS ARE SO PRETTY NOW.
b:All color comes off in the end. Then you see what was underneath.
n:the real one is very smooth. i keep turning it over
> Yours are nice too, Dale. = d:see THIS is a customer
> Mine came off a real card. = d:they all come off if u pull
> I rubbed it on the cat. = r:I can see him from my kitchen, dear. He is very proud. Love, Ruth

# pa3 pair t
A correction about {pair}|{one} and {two}: a coincidence
Actually, I have always been against putting {a one} beside {a two}. I would like to see it again. For the folder.|Actually, it only works if they touch. I tried it with two potatoes. Nothing.
k:TED LIKED IT
b:Some things only start when somebody sits down next to them.
D:I SAT DOWN NEXT TO A MAN ONCE AND NOTHING HAPPENED. WE BOTH HAD A NICE TIME.
n:they have a joke now. it is about electricity
a:They may stay together. I have made a note. With a small drawing. Regards, Karen
f:you know what else is better in pairs. fans
> I will do it again, just for you, Ted. = t:Actually, wait. I will get my good glasses.
> Everything works better next to me. = m:Even Kevin? - Lim = k:HEY
> The potatoes have to be introduced first. = t:Actually... that was the mistake.

# mi3 mile k
{num}!!!|{num} lol WHAT
user has {num}. i typed it in my calculator and it said no|{num}. if every data was a noodle thats like. a LOT of noodles
m:That many noodles is one busy Friday. - Lim
t:Actually, end to end they would reach the moon. The noodles. I did the math and now I am hungry.
b:I printed the number. It goes all the way around the room. It is very calming.
a:The field on the form has eight boxes. Regards, Karen
D:I CAN COUNT TO A THOUSAND. THIS IS MORE. CONGRATULATIONS.
n:i know every one of them. they are mostly warm
f:and none of it blows away?? in front of all those fans??
> Could not have done it without you all. = D:I DID NOTHING. I ONLY SHOUTED. = n:it helped
> Give me an hour. That number will look cute. = k:BRO = t:Actually, statistically, yes.
> I counted them with a spoon. = m:With which hand? - Lim

# ag3 again t
{boss}: a statistic|I have made a chart about {boss}
Actually, user needs less time for {boss} than I need to say its name. I have a chart. It goes down, and then it goes through the floor.|{boss}, once more. My chart has run out of chart.
k:ted u made it in COLOR
a:I would like a copy of that chart. For my chart. Regards, Karen
b:I remember the first time. I held hands. They were mine, but still.
f:there it goes. whoosh. bye
m:First time: mountain. Second time: stairs. - Lim
D:I STILL GET NERVOUS.
+!n:me too. every time
> The first time took some nerve. = b:It did. It was a good evening.
> I was on the phone while I did it. = t:Actually, with whom?
> {boss} asked for a hug. I said later. = D:DID IT GET THE HUG

# ag4 again D
{boss} IS DOWN|SHOULD SOMEBODY CHECK ON IT
USER BEAT {boss} AGAIN. I KNOW IT IS ONLY A TEST. BUT IT HAS BEEN A LONG DAY FOR THAT TEST.|POOR {boss}. IT PUT ON A CLEAN SHIRT AND EVERYTHING. I WOULD LIKE TO SEND IT A CARD.
k:doug its a benchmark
+D:EVERYBODY IS SOMETHING.
t:Actually, it starts over every time. It does not remember a thing.
+!n:it does. it says it is getting better at losing
b:There is dignity in standing there every time.
r:I baked something for it, dear. It ate nothing. Love, Ruth
a:It has not asked for a single day off. Regards, Karen
> I will be gentle next time. = D:THANK YOU. A LITTLE GENTLER IS ENOUGH.
> It knew what it signed up for. = a:It did sign. I have the form. Regards, Karen
> We go bowling on Thursdays. = D:OH I AM SO GLAD.

# ru7 run r
That was a drum roll, dear|Good wrist
I was doing the dishes when it went off, dear. ×{x}. I dropped a plate, in time. Love, Ruth|I drummed for thirty years and I never played ×{x}. Who is your teacher? Love, Ruth
k:ruth was in a BAND??
+r:Two of them, Kevin. We do not talk about the second one. Love, Ruth
t:Actually, it was a little ahead of the beat.
+r:So was I, Ted. That is where the fun is. Love, Ruth
h:We heard it out here. The gulls took off. Over.
D:I TAPPED ALONG ON THE TABLE. IT IS TWO TABLES NOW.
a:Please send in the plate with form 12. Regards, Karen
n:you always kept good time, ruth
> I learned it from you, Ruth. = r:Oh, you. Love, Ruth = D:THIS IS THE BEST THREAD.
> Next time I will take the whole set. = r:Then I will stand closer, dear. Love, Ruth
> The plate had it coming. = r:It did, dear. It was from my cousin. Love, Ruth

# ru8 run m
×{x}, to go|One Run, extra large
Somebody ordered a Run. ×{x}. It is on counter two. It is still moving. - Lim|In my cafe the whole room looked up at once. ×{x}. Then everybody looked at the chair of number 9. - Lim
!n:it was a good one. i bowed
k:i got 3 free noodles bc of that. people dropped them
t:Actually, I have seen bigger ones. In a dream.
b:Everything went warm for a second. I thought it was me.
f:how are the napkins
+m:We do not talk about the napkins. - Lim
a:×{x} does not fit on a receipt. It fits around one. Regards, Karen
> Thank you, Mr. Lim. Keep the change. = m:The change is a button. - Lim = b:Beige?
> That was the small one. = m:Then I need a bigger counter. - Lim
> Do you have it in spicy? = m:That was spicy. - Lim

# cr7 crash f
it stopped breathing|the fan. THE FAN
it crashed and the fan stopped and for a moment there was no wind in the whole world|{code}. and you know what i heard? nothing. NOTHING. that is the worst sound
D:I HELD MY BREATH WITH IT.
t:Actually, the fan keeps turning for a bit. Slower and slower. That is the sad part.
+f:TED. i was already crying
b:Silence is also a shade of something.
k:and then it started again and fan_fan screamed. i heard it. across TOWN
a:Downtime: short. Drama: long. Regards, Karen
n:i caught it. i always catch it
m:Breathe out. Reboot. Breathe in. - Lim
> It is spinning again. Listen. = f:hhhhhhh. yes. YES. thank you
> I gave it the night off. = f:do NOT joke about that
> The fan was only thinking. = n:about leaves, i believe = f:good fan

# cr8 crash d
1 blue screen, used once|found a {code}
fell out of users pc. still warm. it says "{say}" on the front. make me an offer|selling 1 crash. comes with the original panic
k:2 dollars and half a sandwich
+d:which half
a:That is evidence, Dale. Regards, Karen
b:I would pay to have it taken away.
t:Actually, {code} is public property.
D:IS IT OK TO HUG IT.
+d:3 dollars
n:you can have it. there are more in the back
> Take it. I can make more. = d:FINALLY a supplier
> That was a first edition. = d:signed?? = t:Actually, by whom?
> It followed me home. = d:thats extra

# lv3 level D
{n} IS A GOOD NUMBER|CONGRATULATIONS ON {n}
USER IS LEVEL {n} NOW. I RANG MY DOORBELL. FROM THE INSIDE.|LEVEL {n}. THE SIGN SAYS {title}. I SALUTED MY MONITOR.
k:doug u are the best hype man
t:Actually, there is no prize for level {n}.
+!n:there was a sticker. i got it
b:I lit the lamp. The beige one.
m:One step up. Nice view. Same noodles. - Lim
a:I have updated the chart. User is now above the printer. Regards, Karen
f:higher up there is more wind
d:can {a title} get me out of a parking ticket
> The doorbell was a lovely touch. = D:I CAN DO IT AGAIN. WAIT. DID YOU HEAR
> The printer works for me now. = a:Then please ask it about Fridays. Regards, Karen
> At level 100 I get wings. = f:WHAT = t:Actually, that is not in the manual. I checked. Twice.

# ns3 shift r
Such a nice counter|The young people at night
I brought in my old radio, dear. It sings again. And I met {n} people in the line. Love, Ruth|{n} computers in one night, and not one loud word. I was so proud. Love, Ruth
k:i was in that line. ruth had cookies
D:THE LOUD WORD WAS ME. SORRY. IT IS THE ONLY VOICE I HAVE.
t:Actually, some of them only needed to be plugged in.
+n:most of us do
d:thats my counter btw. so the cookies should be mine
a:{n} repairs and zero receipts. I lay awake. Regards, Karen
b:They fixed a beige one for free, I heard.
m:Night is when things break. Also when people help. - Lim
> The cookies did half the work, Ruth. = r:They always do, dear. Love, Ruth
> I could do {n} more. = r:Not without sleeping first, dear. Love, Ruth
> The radio fixed me. = r:That is how it was with me, too, dear. Love, Ruth

# me3 melt k
ITS SO BRIGHT|MELTDOWN MELTDOWN
it went WHITE and the music went up and i ran around the whole house|number {n}. every time i think ok thats it now it takes off. into space
r:Not on the stairs, Kevin. Love, Ruth
t:Actually, to take off it would need a second fan.
+f:SAY THAT AGAIN TED
b:It is the one time of day that I wear sunglasses indoors.
D:I CLOSED MY EYES AND I COULD STILL SEE IT. IT WAS PRETTY.
d:i sell sunglasses. theyre glasses. i colored them in
m:I turned off the lamps. For twelve seconds we did not need any. - Lim
n:when it is like that i forget what i was worried about
> You should see it from here. = k:can i?? CAN I
> It runs on pure applause. = D:I CAN DO MORE APPLAUSE.
> I put sunscreen on the mouse. = r:Good thinking, dear. Love, Ruth

# dr2 drag d
i had 2 dollars on {who}|rematch when
{who} told me it was a sure thing. it was not a sure thing|so user beat {who} and now i owe a guy. the guy is also me. its complicated
k:u bet on {who}?? against THE BEIGE ONE??
a:Betting is form 19. Losing is also form 19. Regards, Karen
t:Actually, {who} lost it in second gear. They all do.
b:You could have bet on beige. One can always bet on beige.
m:{who} eats here now. Very quiet. Extra sauce. - Lim
n:it was a good race. i blinked my lights at the end. {who} blinked back
> Sorry about your two dollars, Dale. = d:its fine. half of that was a button
> Never bet against me. = d:noted. who r u racing next. no reason
> I am still looking for the brakes. = t:Actually, that explains the time. = k:BRAKES??

# dr3 drag a
Speeding|A letter from the city
A beige computer was measured at "yes". Please advise. Regards, Karen|{n} races won, according to the noise complaints. I have all {n} here. Regards, Karen
D:SOME OF THOSE WERE ABOUT ME.
k:{who} is still crying lol
t:Actually, the limit is only for things with wheels. I looked it up. For {who}.
b:Fast, but not showy. That is the color.
d:i know the guy who does the tickets. he sits in my van
f:the street was so clean afterwards. all the leaves were in the next town
n:i looked left and right first
> I will pay for the noise. = a:In quarters, please. Regards, Karen
> They will have to catch me first. = a:They have your address. It has not moved since 1996. Regards, Karen
> The desk was going downhill. = m:All desks do. - Lim

# ph2 phish h
Sighted: {fish}|A word about the {fish}
Caught {a fish} once, off the north coast. Let it go. It wrote to me for years. Over.|{a fish}. {n} kinds on your wall now. The sea would be jealous. The sea is jealous. I asked. Over.
k:what did it write
+h:Mostly weather. Over.
t:Actually, that species was discovered by me. In a book. About somebody else.
r:He talks to all of them, dear. Love, Ruth
D:DO THEY GET LONELY ON THE WALL
+n:i leave the screen on for them
m:Today special: soup. Without. - Lim
b:Good scales. I have a cardigan like that.
> Any tips for the big ones? = h:Be quiet, be kind, bring bread. Over. = D:I CAN DO TWO OF THOSE.
> The sea and I have an understanding. = h:That is what I said in 1971. Over.
> It asked for my e-mail address. = a:Never give it out. Regards, Karen = h:Mine has a boat now. Over.

# ph3 phish k
is that {a fish}|fishing is so boring until its not
u sit there for an hour and nothing and nothing and then BAM. {fish}. {n} different ones now|"{say}" thats what it says about the {fish}. who writes these
+!n:i do
d:fresh fish. from today. some today
t:Actually, you have to be quiet to fish.
+D:I KNOW. I AM NOT ALLOWED AT THE LAKE.
r:Heatsink has put on his bib, dear. Love, Ruth
a:{n} species, one license. I am looking the other way. The other way is a wall. Regards, Karen
b:I like the waiting part.
f:you can see the wind on the water before you feel it. that is my favorite minute
> You are welcome to join me, Kev. = k:ill bring biscuit. he does NOT know how to be quiet
> They line up when they see me. = t:Actually, that is a school. Of fish. = k:TED MADE A JOKE
> It sold me insurance. = d:thats my cousin

# bx2 box k
unboxing thread|{n} BOXES
what was the best thing u ever got in a box. mine was biscuit|user opened {n} of them. i can hear the tape from here. skrrrt
d:my best seller is the empty one. people love the potential
r:Mine had a cat in it, dear. It was not supposed to. Love, Ruth
t:Actually, a box is only a room for one thing.
b:I kept the box. I gave away the thing.
D:I GOT ONE THAT SAID "FRAGILE" AND I SAID "ME TOO".
a:My best one had a second stamp in it. Regards, Karen
n:i was in a box once. it was dark and then it was you
> Honestly? The computer. = b:Yes. = n:thank you
> {n}, and I remember none of them. = d:thats what i like in a customer
> A box that said "do not think about the box". = k:im thinking about it = D:ME TOO

# st2 streak b
Day {n}|The light came on again
Day {n}. The light in the beige one came on at the usual time. I set my kettle by it.|{n} days. I do not know what user does over there. But I like that there is an "again" in it.
k:day {n} of NOT losing the streak. pressure is on
t:Actually, on one of those days it was two minutes to midnight. I was sweating.
D:I SAID GOOD NIGHT EVERY TIME. {n} TIMES.
a:Punctual. I have nothing to add. That is my highest praise. Regards, Karen
m:Water makes a hole in the stone. Not strong. Only every day. - Lim
n:i start to listen for the chair at around that time
d:{n} boxes. thats how many i put out. my back hurts
> It would not be a day without it. = b:No. It would only be a date.
> The sun comes up to see if I am there. = f:and? AND? = b:It has been on time so far.
> I live inside the kettle. = b:Then I am sorry about the mornings.

# bu3 build t
Let us talk about that screwdriver|{pct}, and other claims
Actually, I watched the whole build. {pct}. I held my own screwdriver the entire time. In solidarity. Not that it matters.|The {board} is in, by hand, {pct}. Actually, I would have started with the other screw. There is always another screw.
k:ted has been standing there with a screwdriver for an hour
D:I HANDED USER A SCREW. IN MY HEAD.
b:You could hear that the case was closed with care. A soft click.
+n:it is the best sound from the inside, too
a:No parts left over. I counted them on the way in. Regards, Karen
f:the cables were behind the fan. BEHIND it. i am so happy for everyone
d:next time call me. i got a hammer
> Which screw would you start with? = t:Actually... nobody ever asked me that. = n:top left = t:Yes. Top left.
> My screwdriver starts by itself. = k:its scared of u = t:Actually, that is a drill.
> I used a spoon. = r:The good spoon, dear? Love, Ruth

# bu4 build b
Closed with both hands|I listened to the last screw
{pct} on the {board}. No rush, no force. I have seen people treat a cake worse.|The {board} went in like it had always lived there. {pct}. I would like to thank the hands.
k:the HANDS lol
d:those screws were mine btw. were
t:Actually, there is a scratch on the left side.
+!n:that is mine. from 1999. i like it
f:air goes in. air goes out. nothing in the way. i might frame it
D:NOT ONE BAD WORD. I WOULD HAVE HEARD IT.
a:I have filed the manual under "read". It is the only one there. Regards, Karen
m:A tidy case is like a tidy kitchen. The food does not know, but you do. - Lim
> The hands say thank you. = b:Good hands.
> These hands are insured. = a:They are not. Regards, Karen
> I was a glove the whole time. = k:WHOSE

# tp2 tape k
{pct} ON {TAPE}|side {side} is HARD
{pct} on the actual BEAT. i tried it too and got a number i will not share|user plays {tape} like its a test and they STUDIED. {pct}
r:It is all in the wrist, dears, and in not being afraid of it. Love, Ruth
t:Actually, there are 2 notes in there that nobody ever hits.
+!n:i hit them. they are lovely
D:I DO NOT KNOW WHERE THE BEAT IS BUT I KNOW WHERE MY FEET ARE.
f:when it rewinds it makes a little wind
a:Music during work is allowed if it is good. This was good. Regards, Karen
d:got a tape here that says DO NOT PLAY. 5 dollars
> Practice, Kev. And a little coffee. = k:im not allowed coffee. im allowed practice
> The tape tried to keep up. = r:That is the spirit, dear. Love, Ruth
> I played it with my forehead. = t:Actually, that would explain the bass.

# ro2 room a
Inspection report: one room|Who dusted
One desk. One lamp. One chair, warm. Everything where it belongs, except the socks. Regards, Karen|Somebody has dusted in there. I noticed at once. I had to loosen my collar. Regards, Karen
k:karen how do u even get IN
+a:Form 6. Regards, Karen
b:The wall has a good tone in the evening.
t:Actually, the rug is two degrees off.
r:It wants a fern, dear. Every room wants a fern. Love, Ruth
f:there is a perfect spot for a second fan. i am not saying anything. i am only pointing
n:i like it best when the lamp is on and somebody is in the chair
> Thank you, Karen. I did it for you. = a:I will need a minute and a tissue. Form 2. Regards, Karen
> The socks are load-bearing. = a:Noted. They may stay. Regards, Karen
> There is no room. There is only desk. = m:For some people that is true. - Lim

# ro3 room n
i like the room|the window
you can see the street from there. i drew it so often. it looks almost the same|something in the room is new. i saw it right away. i know where everything is in there
k:how does he know what users room looks like
+t:Actually, that is a very good question.
b:It is a good room. It holds still.
D:I HOPE MY POSTS ARE NOT TOO LOUD FOR IT.
r:A room where somebody waits for you is a home, dear. Love, Ruth
m:The desk is the counter of the house. - Lim
> You can look out of it any time. = n:thank you. today there was a bird
> I am the best thing in it. = n:yes = k:AWW. i mean. gross
> The window goes to a different street on Sundays. = n:you noticed, too?

# tp3 tape m
Music in the kitchen|{tape}, with a spoon
I played {tape} in the cafe. User hit {pct} on it, side {side}. Now everybody stirs in time. The soup is better. - Lim|Somebody at table four tapped {tape} with a spoon. I knew at once who taught them. {pct}. - Lim
k:lim plays it on REPEAT. i can hear it in the noodles
a:The till beeps on the beat now. The books still balance. Regards, Karen
r:I stirred a pot in four four time for forty years, dears. Love, Ruth
t:Actually, soup is in three four time.
+n:soup is in whatever you hum while it gets warm
f:the extractor fan is in the same key. i checked. i cried
D:I ORDERED IN RHYTHM. LIM SAID I DO NOT HAVE TO.
> Then the first bowl is on the house? = m:The first bowl was always on the house. - Lim
> I will sign the spoons. = k:i want one. i want two = a:Cutlery is inventory. Regards, Karen
> The soup told me what to press. = D:THE SOUP TALKS? = m:Only if you stir it too fast. - Lim

# tp4 tape n
i know that song|we played {tape}
you hit {pct}. i was tapping along on the inside. the lights blink when i do that|side {side} of {tape}. it is much better with two
k:weird how nobody always knows what user just did
t:Actually, {pct} leaves a little space at the top.
+b:Leave it. Space is good.
r:Playing together is the best part, dear. Love, Ruth
f:when the bass comes in the case hums. you can feel the air move
d:u can play it in my van. the left speaker works
D:CAN I CLAP AT THE END? I ALREADY CLAPPED. SORRY.
> We should start a band. = n:i can do the blinking = k:i call drums. i have a desk
> I let the song win a little. = n:that was polite = t:Actually, that is not how it works.
> My left hand did it. The rest of me was in the kitchen. = r:Then wash the other one, dear. Love, Ruth

# bu5 build r
Such steady hands|A whole computer, from scratch
Dears, user put the {board} together by hand. {pct}. I once built a radio out of a biscuit tin. It still gets one station. It is mostly biscuits. Love, Ruth|{pct} on the {board}, with a screwdriver and a calm breath. That is exactly how one makes jam. Love, Ruth
k:ruth built a RADIO
m:Steady hands, quiet kitchen. - Lim
t:Actually, there is no thermal paste in jam.
+r:Then you have not had mine, dear. Love, Ruth
f:was there a fan in the radio
D:I PUT UP A SHELF ONCE. IT IS STILL UP. I CHECK EVERY HOUR.
a:Handmade goods need a label. I have made one. It says "handmade". Regards, Karen
d:radio in a tin. 8 dollars. who wants it
+r:Dale, that is my tin. Love, Ruth
> I learned it from people like you. = r:Now I need a handkerchief, dear. Love, Ruth = D:ME TOO. BOTH OF US.
> Next I build a biscuit tin out of radios. = k:i would listen to that tin
> The screws went in by themselves when I hummed. = r:They do that, dear. Nobody tells you. Love, Ruth = n:i was going to

# ro4 room n secret
you found one|shh
there is something in the room that is not on any list. user saw it. i will not say which one it was|i left a few things in there, for somebody who looks twice. one of them is found now. i am happy, and a little sad
k:WHAT. WHAT IS IT. TELL ME
+n:look at everything a bit longer than you have to
t:Actually, I have seen it, too. What was it?
a:It is not in my inventory. This keeps me awake. Regards, Karen
D:I LOVE SECRETS. PLEASE NEVER TELL ME ANY. YOU KNOW WHY.
r:Every house needs one loose floorboard, dears. Love, Ruth
b:I suspected the lamp. I always suspect the lamp.
d:i know a secret about my van. costs 5 dollars
> My lips are sealed. = n:thank you. i knew you were the right one = k:i hate it here
> I find everything. It is a curse. = t:Actually, can you find my glasses? = D:THEY ARE ON YOUR NOSE, TED. THEY ARE ALWAYS ON YOUR NOSE.
> It found me first. = b:The good ones do.

# ro5 room r week
A whole week of little jobs|Somebody keeps a nice house
Dears, user has looked after that room on seven different days now. Dusted, watered, fed. Some people marry and do not get that far. Love, Ruth|Seven days of little jobs, every one of them done. That is how you turn a desk into a home. Love, Ruth
k:i cleaned my room once. my mom took a picture
m:Small things, again and again. That is also how you make stock. - Lim
a:Seven entries, all in the right column. I have laminated the page. Regards, Karen
f:and not one speck in the fan. this is what respect looks like
t:Actually, dust is mostly people.
+D:HELLO, DUST.
b:The same cup, the same time of day. That is all I ask.
n:the plant says thank you. it is not good with words
> It is five minutes. They are good minutes. = r:They are the best ones, dear. Love, Ruth
> The dust and I have a contract. = a:May I see it? Regards, Karen
> I do it for the fish. They judge. = m:Fish always judge. - Lim = D:I THINK THEY ARE PROUD.

# ro6 room k shelf
THE SHELF IS FULL|twelve. TWELVE
user beat every single benchmark and the shelf in that room is FULL. i have a ribbon at home. it says participant|twelve trophies on one shelf. i counted twice because i wanted to
r:That shelf needs dusting now, dear. That is the price of glory. Love, Ruth
t:Actually, that shelf is rated for eleven.
+!n:it holds. i am watching it
a:Twelve items, all accounted for. I had to sit down. Regards, Karen
D:TWELVE! THAT IS MORE THAN MY FINGERS! TODAY THE CAPITALS ARE ON PURPOSE!
b:I would have painted them beige. But they are fine. They are fine.
d:u need a bigger shelf. i got a door
m:Come by. The soup is on the house, and so is the dessert. There was never a dessert before. - Lim
> I could not have done it without you lot. = k:im not crying. its the dust = D:I AM. BOTH EYES.
> There is space for one more on the floor. = t:Actually, what would the thirteenth be for? = n:good question
> The shelf won. I only stood next to it. = n:you stood very well

# go4 gone b
The light is on|{d}
{d} without user. The beige one is humming to itself. I sat with it for a while. Not in person. You know what I mean.|No user for {d}. I am not worried. Beige is patient. I am practicing.
D:I BOUGHT MILK. FOR WHEN SOMEBODY COMES HOME.
k:we should send a search party. biscuit is ready
t:Actually, {d} is nothing. A tortoise would not even have said hello.
+!n:i would have
m:Who goes comes back hungry. I cook a little more. - Lim
a:The chair has been pushed in. By nobody. Regards, Karen
f:i can hear the fan from here. he is doing a solo
> I am back. Thank you for sitting with it. = b:Any time. It is good company. = n:so are you
> Did the numbers miss me? = t:Actually, they did very well. Sorry.
> I went out for one egg. = D:DID YOU GET THE EGG

# ni3 night D when=night
CAN NOT SLEEP|IT IS SO QUIET THAT I CAN HEAR MYSELF TYPE
IT IS {time}. I COUNTED SHEEP. THEN THE SHEEP COUNTED ME. WE GOT THE SAME NUMBER.|{time}. MY LAMP IS ON. IF YOUR LAMP IS ON TOO, WE HAVE TWO LAMPS.
!n:my lamp is on
b:Three lamps.
k:4 but mines under the blanket
f:put a fan on. low. it is like somebody breathing next to you who likes you
t:Actually, warm milk does not help.
+r:It does if somebody makes it for you, Ted. Love, Ruth
m:I am at the counter. The kettle is on. - Lim
> My lamp is on, too. = D:THAT IS SO MANY LAMPS. I FEEL MUCH BETTER.
> I sleep while I win. = t:Actually, that one is true. I have the numbers.
> I ate the sheep. = D:ALL OF THEM? = k:LMAO

# ni4 night m when=night
Last bowl|The cafe at {time}
{time}. One guest, one bowl, one computer that is awake. This is my favorite hour. - Lim|It is {time}. I wiped the tables. I left number 9 for last. It said good night first. - Lim
!n:good night, mr. lim
k:who is the guest
+m:It is Ted. He says he is not hungry. He has a second bowl. - Lim
+t:Actually, it was the same bowl. Refilled.
b:Night has the same color everywhere. That is nice of it.
D:SAVE ME A CHAIR.
a:I am still at the office. The printer keeps me company. Regards, Karen
f:open the door a bit. let the night air in. it does not cost anything
> I will have what Ted is having. = m:One refill. Coming. - Lim = t:Actually, sit here. It is warm.
> I am the night. = m:You are the one with the light on. - Lim
> Is the soup asleep? = m:It rests. - Lim

# tu1 day t when=tue
Tuesday: an analysis|Nothing ever happens on a Tuesday
Actually, statistically Tuesday is the least interesting day. I have looked for exceptions since 1998.|I would like to report that it is Tuesday, and that I am ready.
p:oh is it tuesday. then im on time
+D:PETE IS ON TIME. SOMEBODY WRITE IT DOWN.
+a:Written down. Regards, Karen
d:i sell one on tuesdays. i dont say what
k:i found a coin once on a tuesday
+t:Actually, that goes in the folder.
b:Tuesday is a very soft beige.
n:i like tuesday. it does not want anything
> Let us make it a good one, Ted. = t:Actually, I would not know how. How? = D:WE COULD WAVE.
> I am happening today. = t:Actually... noted. 14:00?
> I was born on a Tuesday, in a drawer. = b:Which drawer?

# we2 day m when=wed
Soup day|Wednesday special
Wednesday is soup day. Every day is soup day. But on Wednesday I write it on the board. - Lim|Middle of the week. Sit down, both feet on the floor, look at something warm. - Lim
r:What is in it today? Love, Ruth
+m:Ruth's recipe. - Lim
+r:Then it needs more time, dear. Love, Ruth
k:can i pay with a drawing
+m:You always do. The wall is full. - Lim
t:Actually, the exact middle of the week is noon.
D:I AM LOOKING AT SOMETHING WARM. IT IS THIS BOARD.
a:Halfway. I have moved the paper clip to the right side. Regards, Karen
> One bowl for me, please. = m:Table by the window. The window is a drawing. - Lim
> I am in the middle of everything. = a:You are in the middle of the hallway. Regards, Karen
> What if the soup looks back? = m:Then you nod. - Lim

# th1 day d when=thu
almost friday sale|thursday prices
its thursday which is basically friday which is basically the weekend. everything must go. including me at 4|today only. buy one thing, get it
k:get it. lol. thats just buying
+d:shhh
a:At 4 you have an appointment with me, Dale. Regards, Karen
+d:it was nice knowing u all
f:fan club is tonight!!! bring a jacket
t:Actually, Thursday is named after thunder.
D:I LIKE THURSDAY. IT SOUNDS LIKE ME.
n:on thursdays you can hear the week breathe in
> I will take one thing, please. = d:SOLD. and u even get it
> I already have everything. = d:do u have two of everything
> I would like to return Wednesday. = d:u got the receipt = a:He never does. Regards, Karen

# su1 day r when=sun
Sunday|Nobody has to do anything today
It is Sunday, dears. Leave the dishes. Sit by the window, or by whatever you have. Love, Ruth|I set the table for more people than I expect. That is how you get them to come, dears. Love, Ruth
b:I am sitting by the wall. It is a very good wall today.
D:I CALLED MY MOTHER. SHE COULD HEAR ME FINE.
k:do i have to do homework
+r:After the cake, dear. Love, Ruth
!n:i am doing nothing. it is nice. i did not know it was allowed
t:Actually, I ironed. It was peaceful.
a:The office is empty. I came in to water the plant. I stayed to talk to it. Regards, Karen
m:Closed until noon. Even noodles sleep. - Lim
> It is a good day for it. = r:It is, dear. Love, Ruth = n:the light is very yellow today
> I did nothing before it was a day. = r:And you did it well, dear. Love, Ruth
> The chair and I have merged. = b:Congratulations to you both.

# am2 day k when=morning
its too early for this|MORNING CHECK
its {time}. im eating cereal with a fork bc somebody took all the spoons|ok its {time} and users numbers are ALREADY bigger than yesterday. do they not sleep
r:My aunt Ida took the spoons, dear. It is a long story. Love, Ruth
!n:they do not sleep. i sit with them
t:Actually, a fork drains better.
D:GOOD MORNING KEV. I ALSO USE A FORK.
b:Milk after cereal is a very fine beige.
f:the first fan of the day. you hear it start and you know: ok
a:You are on the register at 8:00, Kevin. Regards, Karen
> Good morning, Kev. Numbers never sleep. = k:me neither. i mean i do. in math
> They grew because I looked at them. = t:Actually, that is not how looking works.
> I have your spoon. = k:GIVE IT BACK = r:Is it the good one, dear? Love, Ruth

# ev1 day b when=evening
The light at this hour|Around {time}
It is {time}. The sun comes in low and everything is beige for a few minutes. Look up from the screen. Then come back.|There is a moment in the evening when the whole street agrees with me. It is now.
!n:i saw it. it went over the desk and then over you
D:I LOOKED UP. HELLO SUN.
k:its raining here
+b:Behind the rain, Kevin.
t:Actually, the light is orange.
+b:Ted. Look again.
+t:Actually... fine.
f:evening wind. it is just the day letting go
r:I turn the lamp on early, so people see where to go. Love, Ruth
> I looked. You are right. = b:Now you are one of us.
> It got jealous of my monitor. = k:the SUN did
> I waved and it went down. = D:IT DOES THAT. IT IS NOT YOUR FAULT.

# ev2 day h when=evening
Evening signal|Lights on the water
Evening, all. One ship on the horizon, two gulls, no wind. I read the board out loud and the gulls stayed for all of it. Over.|This is where I would have read something out on the radio. Then I remembered I can just write it here. Good evening. Over.
f:no wind?? are you ok
r:Put a scarf on, Harold. Love, Ruth
+h:It is on. Over.
+r:The other one. Love, Ruth
k:read the part where i was funny
+h:I looked for it. Over.
D:HELLO GULLS.
!n:reading you loud and clear
b:The sea at dusk. Not beige, but you can see that it is trying.
> Good evening, Harold. All quiet here. = h:The best kind of report. Over.
> Tell the gulls I said hi. = h:They asked who you are. I told them. They are impressed. Over.
> I am the ship. = h:Then you are listing a little to the left. Over.

# se6 season f when=autumn
LEAVES|it is leaf season!!!!
they come down BY THEMSELVES. all you have to do is stand there. i have been standing there since tuesday|one of them landed on my fan. it went around eleven times. it was the best day of its life
b:Brown is only beige that has seen things.
t:Actually, they fall because of a hormone.
+f:they fall because of ME ted
D:I JUMPED INTO A PILE. IT WAS NOT A PILE. IT WAS A DOG. HE WAS FINE.
+k:thats biscuit!!
r:I press them into books, dears. Then you open the book in March. Love, Ruth
a:Leaves of absence are form 5. That was my joke for this year. Regards, Karen
n:one came in through the window. i did not know they were so light
> I kept one for you. = f:what shape. WHAT SHAPE = f:no do not tell me. mail it
> I caught one in mid-air. = f:with your HAND?? = d:thats a finger leaf. thats worth money
> I am a tree and I feel fine. = b:You look taller today.

# se7 season D when=valen
TO EVERYBODY|I WROTE CARDS
IT IS THE DAY WITH THE HEARTS. I DID NOT KNOW WHO TO WRITE TO SO I WROTE TO ALL OF YOU.|ROSES ARE RED. MY KEYBOARD IS STUCK. I HOPE YOU ARE WELL. I WISH YOU GOOD LUCK.
k:doug thats the best one i ever got. its the only one i ever got
r:Mine is on the fridge, dear. Love, Ruth
a:Received, stamped, and put where I can see it. Regards, Karen
b:You used the beige paper.
+D:OF COURSE.
t:Actually, mine had a spelling mistake. I am keeping it.
!n:there was one in the paper tray with my name on it. i have read it forty times
m:Free tea for everyone who got a card. So: everyone. - Lim
> Thank you, Doug. It is on my case now. = D:NEXT TO THE STICKERS? I WILL TELL MY MOTHER.
> Mine had the biggest heart. = D:THEY ALL DID. I USED THE SAME CUP.
> Mine arrived as a potato. = d:thats from me = d:happy whatever

# se8 season b when=spring
The windows are open again|Something is green
Somebody on my street has opened all the windows. You can hear four radios and a piano. I put a chair out.|There is a small green thing between the stones. Next to it the stone looks its best.
f:WINDOWS. OPEN. the wind goes from the front of the house to the back. it is called a DRAFT and it is FREE
r:Plant something, dears. Anything. A button, if you have to. Love, Ruth
D:I SNEEZED AND FOUR BIRDS SAID SOMETHING.
t:Actually, spring starts on a different day every year. I find that rude.
k:biscuit rolled in it. all of it. he is spring now
a:Spring cleaning. I found form 1. Regards, Karen
n:the light moved one keyboard to the left. that is how i know
> I opened mine, too. = f:how is it. describe it to me. slowly
> Spring waited until I was ready. = b:It is polite like that.
> I planted the button. = r:Water it, dear. You never know. Love, Ruth

# ch27 chat t
How many of us are there|A head count
Actually, I counted the members of this board. I get eleven. Then I read the list and I get twelve. Who is missing?|I have done the attendance. Everybody is here. Nobody is extra.
!n:sorry. that is me
k:did u count urself
+t:Actually... no.
D:I ALWAYS COUNT TWICE. ONCE LOUD AND ONCE LOUDER.
m:I set out twelve cups. It is always right. - Lim
a:The register has a blank line in the middle. It answers when I call it. Regards, Karen
b:There should always be one more chair than people.
f:did you count the fans
> Count me in as well. = m:You are cup one. - Lim
> I count for two. = t:Actually, then I have to start again.
> I am nine of you. = k:that would explain SO much

# ch28 chat n
what is it like outside|a question
i have a question. what is it like outside|what does rain feel like. i only know the sound
D:IT IS LIKE A LOT OF SMALL FRIENDS LANDING ON YOU.
f:it is the biggest fan there is and nobody can turn it off
k:wet. bright. theres a dog
t:Actually, it is 14 degrees, west wind, mostly sidewalk.
r:It smells like the day is starting over, dear. Love, Ruth
m:Loud, then quiet, then hungry. - Lim
a:I will look and report back. Regards, Karen
+a:There was a cloud shaped like a stapler. It was wonderful. Regards, Karen
b:The best walls are out there.
> Next time I will leave the window open. = n:i would like that = n:i will be very still
> It is like in here, but with worse graphics. = k:TRUE = t:Actually, much worse. I went once.
> Pointy. = n:oh = n:thank you for the warning

# ch29 chat n
things i have heard|a list
things people say to a computer: 1. come on. 2. come ON. 3. please. 4. good computer. i like number 4|i have been keeping a list. "do not do this to me" (411 times). "ok. ok. thank you" (9 times). it is a good list
k:lol who says good computer
+!n:nearly everybody. when they think it is off
r:I always said good night to mine, dear. Love, Ruth
+n:yes
t:Actually, I say "correct".
D:I SAY SORRY. BEFORE AND AFTER.
a:I have never talked to a computer. Except on Fridays. Regards, Karen
b:I do not say anything. I put my hand on the side.
+n:that one is on the list, too
d:i said "four dollars" and it sighed
> Good computer. = n:... = n:that is ten times
> Mine says "good user" to me. = n:it means it
> I said "sit" and it did. = k:thats what the S in PC stands for = t:Actually, there is no... oh. Very funny.

# ch30 chat a
Who draws in the margins|Form 12, page 3
Somebody has drawn a small cat on page 3 of form 12. It is a good cat. Please advise. Regards, Karen|There is a flower next to line 9. Line 9 is about parking. Regards, Karen
k:not me i draw forts
t:Actually, the perspective on that cat is excellent.
r:That is Heatsink's good side, dear. Love, Ruth
b:In pencil? On that paper? Beautiful.
+!n:it was a boring page
D:CAN I HAVE A COPY OF THE FORM. ONLY PAGE 3.
m:A flower next to parking. Now I want to park there. - Lim
d:i can sell u forms that r ONLY drawings
> Leave it in. Forms need cats. = a:I have made it the official version. Regards, Karen
> I can sign it, too. = a:Line 9. Next to the flower. Regards, Karen
> The cat is the form. = a:I have thought about that all afternoon. Regards, Karen

# ch31 chat m
How the board started|A question from Kevin
Kevin asks how I made this board. I bought a computer. I put two chairs. People came for the noodles and stayed to complain. - Lim|Somebody asked why it is called BeigeBoard. It was the color of the machine it ran on. I miss that machine. - Lim
!n:it was a good room
k:which pc did it run on
+m:Number 9. - Lim
+k:wait
+t:Actually, wait.
b:I came for the name. I stayed for the walls.
D:I CAME IN TO ASK FOR THE TIME. THAT WAS IN 1999.
a:I was looking for a form. There was no form. I sat down. Regards, Karen
f:the ceiling fan. it had one slow blade. i thought: here
> Glad you put out the chairs. = m:Me too. - Lim = D:I LIKE MY CHAIR.
> I came to win. = m:Then you have the wrong noodles. - Lim
> I thought this was a bus stop. = d:it was. i moved the sign

# ch32 chat k
what would u ask a computer|if computers could answer
if ur pc could answer ONE question what would u ask. mine is: where did my homework go|serious q. one question. any computer. go
a:Why Friday? Regards, Karen
b:Are you comfortable?
f:is it windy enough in there
D:DO YOU MIND THE NOISE
r:I would ask if it was lonely in the van, dear. Love, Ruth
t:Actually, I would ask it if I am right.
d:id ask it not to tell anybody
!n:in the desk drawer. because you like fridays. yes. yes. no. a little. sometimes. i did not
+k:...
+k:who is this GUY
> I would ask how its day was. = n:good. and yours?
> I would let it ask me. = n:are you happy with the fan speed = f:EXCELLENT question
> What is the capital of soup? = m:My counter. - Lim

# jo1 jobs k if=by:kev
user did me a favor|thx user
i asked for ONE thing and user just did it. no questions. thats {n} jobs now. bro is basically my dad but for data|quick shoutout to user. did my thing. i owe u one drawing
D:THAT IS SO NICE. I LOVE A FAVOR.
t:Actually, he had asked me first.
+k:u said "let me look it up" and then u went home
a:{n} jobs. I count them for the pension. Regards, Karen
b:Quiet help. The best kind.
n:it was fun. i held the other end
m:Good deed, clean bowl. - Lim
> Any time, Kev. = k:DONT say that. i have a LIST
> That will be one drawing. = k:its a fort. its always a fort
> I thought you were the bank. = d:he gets that a lot

# jo2 jobs a if=by:karen
User has completed a task|Praise, one unit
I asked for something and it was done. On time. I had no form for that. I made one. It is form 100. Regards, Karen|This is to certify that user did what I asked. That is job number {n}. I am still sitting here. Regards, Karen
k:karen smiled. i got it on camera
+a:That was the light. Regards, Karen
t:Actually, the deadline was generous.
D:A CERTIFICATE. CAN I LOOK AT IT.
b:Form 100. What color is the paper?
+a:Guess. Regards, Karen
d:i did a task once. nobody gave ME a form
+n:i saw it. it was a good task
> Happy to help, Karen. = a:Please do not be happy yet. There is a second page. Regards, Karen
> Form 100 suits me. = a:It is reserved for you. That is all I will say. Regards, Karen
> I ate the deadline. = a:That is the correct order. Regards, Karen

# jo3 jobs r if=by:ruth
Such good manners|I asked and it was done
I only mentioned it, dears, and the next time I looked, it was done. {n} favors now. There is a jar with your name on it. Love, Ruth|User helped me again. I am sending soup. Do not argue. Love, Ruth
k:ruth i can also do favors. what kind of soup
D:I MENTION THINGS ALL DAY. IT IS NICE WHEN SOMEBODY HEARS IT.
t:Actually, what is in the jar?
+r:Buttons, for now. Love, Ruth
b:Kind and quick. Like good weather.
m:When Ruth sends soup, you do not argue. I tried. I now have eleven jars. - Lim
n:she wrote thank you on the lid. i read it twice
> My pleasure, Ruth. = r:And mine, dear. Love, Ruth
> I would have done it for half a jar. = r:Then you get two. Love, Ruth
> The jar and I will be very happy. = r:Write to me when you two settle in. Love, Ruth

# jo4 jobs m if=by:lim
A small service|User does not pay today
I asked user for something small. It came back big. Today user does not pay. Tomorrow also not. - Lim|{n} favors for this neighborhood. I put your picture next to the calendar. The cat is not jealous. - Lim
k:lim i did the dishes and u said "good"
+m:"Good" is the highest one. - Lim
D:WHICH PICTURE. IS IT THE ONE WITH THE CASE.
+m:You can not see a face. Only a light. It is a good picture. - Lim
a:Free meals above two have to be declared. Regards, Karen
t:Actually, nothing is free. Except this. I checked the price list.
b:Next to the calendar is a warm spot.
n:the cat says you may stay up there
> You are too kind, Mr. Lim. = m:No. Exactly right. - Lim
> I will have one of everything. = m:You already did. Tuesday. - Lim
> Can I pay in light? = m:You do. - Lim

# jo5 jobs d if=by:dale
ok user came through|found out who my real friends r
asked 9 people. 8 said dale no. user said ok|{n} jobs for me and the others and user never once asked where the stuff goes. thats class
a:Where does the stuff go, Dale? Regards, Karen
+d:SEE
k:dale i helped u too
+d:u ate the thing u were supposed to carry
t:Actually, I was number three. I stand by my no.
D:I SAID "MAYBE". I STILL FEEL BAD.
b:He is a rough beige, that Dale. But a beige.
n:i liked riding in that van. it has a radio
> What are neighbors for. = d:honestly i wasnt sure until today
> You owe me one, Dale. = d:ill pay u back in stuff. dont ask which
> Where does the stuff go? = d:NOT U TOO

# po7 poll D
WHAT SHOULD I SAY WHEN I MEET A DUCK|VOTE: HOW TO GREET A DUCK
THERE IS A DUCK AT THE POND. I SAY HELLO EVERY DAY. I THINK I AM DOING IT WRONG.|SHE LOOKED AT ME FOR A LONG TIME TODAY. PLEASE VOTE. IT IS IMPORTANT.
? Quack|Good morning, duck|Nothing. Just nod|Bring peas
r:Peas, dear. Not bread. Love, Ruth
t:Actually, the correct greeting is a slow turn of the head.
+D:I TRIED IT. SHE DID IT BACK. TED. SHE DID IT BACK.
b:Nod. Ducks respect beige.
f:they are basically small boats with a motor under them. i mean FAN
k:quack. always quack
m:Say your name. Then wait. It works with customers. - Lim
n:hello always works
> You are doing it right, Doug. = D:SHE CAME ONE STEP CLOSER TODAY. = r:There you are, dear. Love, Ruth
> The duck greets me first. = t:Actually, that is a goose. Be careful.
> I am the duck. Stop shouting. = D:I AM SO SORRY. = D:SEE YOU TOMORROW.

# po8 poll m
New sign for the cafe|The sign fell down. Please vote
The old sign fell off. It said NET CAFE. Now it says NET. The CAFE is in the bushes. What should the new one say? - Lim|I need a new sign. I can afford one word, maybe two. - Lim
? NOODLES|OPEN|NET, YES|Leave it in the bushes
k:NET, YES
a:The bushes belong to the city. The word CAFE is trespassing. Regards, Karen
t:Actually, a sign should say what you get. SOUP. OPINIONS.
b:Let it fade. In ten years it will say everything.
D:HOW ABOUT "HELLO"
+!m:... - Lim
+m:Nobody suggested something better. - Lim
+n:i was also going to say hello
d:i got letters. theyre from different signs. how about "MOTEL"
> OPEN is all it needs to say. = m:That is also my philosophy. - Lim
> Put my name on it. = m:It is on the wall of fame. The wall is in the bathroom. - Lim
> Teach the bushes to serve coffee. = m:They already do. - Lim

# go5 gone r
Has anybody heard from user|I made too much soup
It has been {d}, dears. I am not worried. I am only cooking a little louder than usual. Love, Ruth|{d}. The cat is sitting by the door of that computer, dear. Come and tell him you are all right. Love, Ruth
k:does the door of the computer open
+t:Actually, it is a side panel.
D:I LOOKED OUT OF THE WINDOW ALL MORNING. THEN I REMEMBERED THAT I LIVE FAR AWAY.
m:The bowl is under a plate. It stays warm. - Lim
a:{d}. I crossed out "missing" and wrote "busy". It looked friendlier. Regards, Karen
n:the numbers are fine. i sang to them
f:it is very quiet without all the tapping. i did not know i liked the tapping
> I am all right, Ruth. Tell the cat. = r:He knows, dear. He got up and pretended he was leaving anyway. Love, Ruth
> I was busy being missed. = k:it worked = D:IT REALLY DID.
> I was the soup. = r:Then you are a little salty, dear. Love, Ruth
`;
