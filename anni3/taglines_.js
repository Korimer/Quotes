const taglines = `
Still going
Never better
emptiness
Encore
For the Nth time
Hole in the Mountain
Choose your path
Without purpose
Please
Divide and Conquer
One can prevail
You're starting to realize
Information overflow
It's a long way up
Without hope
Hole in the heart
One of Many
Ready
Until nothing is left
Encore
And all of our gratitude
Always with you
You'll be ok
One down
Just for you!
...And all that's ahead
`.split("\n")

const punctuation = [ "!", ".", "?" ]

let rand_tagline = Math.floor(Math.random() * (taglines.length-1))
let rand_punct = Math.floor(Math.random() * 3)
document.getElementById("tagline").innerHTML = taglines[rand_tagline] + punctuation[rand_punct]
