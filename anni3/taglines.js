const taglines = `
Atop the triune summit
The end of things, the start of things
And it all, for what
Again, Again, Again, and..
It means everything
Information overflow
It's a long way down
...and all that's left behind
Salvation embodied
As it is, as it always was
It's madness
Until nothing is left
Scattered and lost
A bitter cure
You can do it
...Really
The long-awaited anticlimax
You know the drill
Worse than nothing, better than anything
Encore
And all of our gratitude
Critical mass
Purpose before meaning
Always with you
You were made for this
Yes
...Certainly
Meaning beyond compare
`.split("\n")

const punctuation = [ "!", ".", "?" ]

let rand_tagline = Math.floor(Math.random() * (taglines.length-1))
let rand_punct = Math.floor(Math.random() * 3)
document.getElementById("tagline").innerHTML = taglines[rand_tagline] + punctuation[rand_punct]
