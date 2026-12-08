export type SpotlightQA = {
  q: string;
  a: string[]; // paragraphs; may contain <em> tags
};

export type SpotlightArticle = {
  slug: string;
  finalistSlug: string;
  title: string;
  kicker: string;
  excerpt: string;
  discipline: string;
  date: string;
  intro: string; // person-specific intro (may contain <em> tags)
  editorialPhoto?: string; // spotlight-specific portrait (overrides longlist headshot)
  artworks?: { src: string; title: string }[]; // work samples shown after the Q&A
  qa: SpotlightQA[];
};

export const spotlights: SpotlightArticle[] = [
  {
    slug: "shortlist-spotlight-agbeye-oburumu",
    finalistSlug: "agbeye-oburumu",
    title: "Agbeye Oburumu on Art for Life's Sake, Social Consciousness, and the Architecture of Poetry",
    kicker: "Shortlist Spotlight",
    excerpt: "Writer and spoken-word poet Agbeye Oburumu discusses art as social engineering, reciting Shakespeare in primary school, and interrogating what it means to become.",
    discipline: "Poetry, Spoken Word & Prose",
    date: "7 December 2026",
    intro: "For Agbeye Oburumu, storytelling is an act of social responsibility—a way to interrogate power, preserve memory, and restore dignity to overlooked lives. Shaped early by his father's personal library and the biographies of Nigeria's founding figures, his work across poetry, spoken word, and prose treats language as an intellectual and moral instrument rather than mere entertainment. Here, he reflects on reciting Shakespeare in primary school, building campus literary communities, and his upcoming project on the quiet complexities of becoming.",
    editorialPhoto: "/images/prize-2026/spotlights/agbeye-oburumu.jpg",
    artworks: [
      { src: "/images/prize-2026/spotlights/agbeye-oburumu-artist.jpg", title: "Agbeye Oburumu with his work" },
      { src: "/images/prize-2026/spotlights/agbeye-oburumu-with-paintings.jpg", title: "With paintings" },
    ],
    qa: [
      {
        q: "When did you first realise you wanted to tell stories through your art, and what sparked your interest?",
        a: [
          "My love for storytelling started with my being introduced to reading. I was exposed very early to literature, particularly the <em>Ladybird</em> series and the <em>Lantern</em> books. I read the series on Ahmadu Bello, Nnamdi Azikiwe and Obafemi Awolowo. It was an interesting phase of my life.",
          "Storytelling had always been a part of my life because I would often narrate the stories I had read to my father, my mother and anyone who cared to listen. So, that was the start of storytelling for me. I started telling the stories I had read before I started writing the stories I wanted to tell.",
        ],
      },
      {
        q: "How would you describe your body of work to someone encountering it for the first time?",
        a: [
          "I would describe my art as man's attempt to explicate and make meaning of human lived experiences. My work is steeped in the collective consciousness of a people and the social consciousness of society. I am particularly influenced by Chinua Achebe's famous assertion that art for art's sake is just another piece of deodorised dog shit.",
          "I hold this position because of the society I come from, a society bedevilled by numerous challenges. If we do not use art as a tool for social engineering, if we do not embrace art for life's sake and instead engage with it merely for entertainment, then we are doing ourselves and art a disservice. We are failing to allow art to fulfil its full potential in society, and that is something I do not want.",
          "My work frequently engages with questions of democracy, human dignity, identity, social justice, inequality and the relationship between individuals and the societies they inhabit. I am particularly interested in telling stories that restore humanity to people and experiences that society often overlooks.",
          "I am interested in what language can do. Can it challenge an assumption? Can it make someone reconsider a position? Can it preserve a memory that society would rather forget? Can it give expression to an experience that has remained unarticulated?",
        ],
      },
      {
        q: "Can you walk us through your creative process, from idea to finished work?",
        a: [
          "My creative process is non-linear. It can best be described as the flow of a river because it comes in different forms, just as waves come in different sizes. Sometimes, it is my intrusive thoughts that get the better of me and make me create. Sometimes, it is a conversation. At other times, it is a historical event, a social contradiction, an experience of injustice or even an ordinary human interaction. I am particularly drawn to the things people have become accustomed to accepting without questioning.",
          "Once an idea catches my attention, I begin to interrogate it. I read, research, reflect and sometimes allow the idea to sit with me for a while. I want to understand the subject beyond its immediate appearance because I believe a compelling artistic expression should have some intellectual foundation.",
        ],
      },
      {
        q: "How have your style, delivery or process evolved over time?",
        a: [
          "My artistic evolution has been a process of unlearning, experimentation and discovering what I want my voice to represent.",
          "Over time, my understanding of poetry has expanded. I have become more interested in the architecture of a poem, the relationship between its individual lines and the larger philosophical argument it makes.",
        ],
      },
      {
        q: "What do you hope people feel or take away from your work?",
        a: [
          "There is something I find particularly interesting about the relationship between art and memory. I want some of my work to remain with people long after the performance has ended. Not necessarily because they remember every word, but because a particular thought, image or question continues to accompany them.",
        ],
      },
      {
        q: "Who or what has shaped your creative journey?",
        a: [
          "My creative journey has been shaped by different people at different points in my life. Looking back, I realise how much of who I have become creatively is connected to those encounters.",
          "My father was one of my earliest and most significant influences. He made reading an important part of my childhood. He bought books for me and gave me unhindered access to his personal library. Considering his own interests and background in literature, he was intentional about ensuring that I read. I read voraciously, and beyond reading, he made me commit quotations, literary passages and speeches to memory.",
          "These remain some of my fondest childhood memories. I remember reciting Mark Antony's speech in Shakespeare's <em>Julius Caesar</em> while I was in primary school. The audience was in awe, and that experience left an impression on me.",
          "In secondary school, my Literature teacher, Mr Kenneth Ofurum, became another significant influence. He made me fall in love with literature, particularly through his ability to simplify literary texts and make them accessible. Under his influence, I began to see literature not merely as a school subject but as a space for creative expression. I started writing poetry, prose and essays. In 2011, my first short story was published in a literary magazine called <em>Education Rescuer</em>.",
          "At university, I encountered another defining influence, Enajemo Karo. When I wrote my first spoken-word piece for stage performance, he gave me his performance slot, even when some people questioned my ability. He believed I deserved an opportunity and gave the piece its title, <em>Iconoclast</em>. That experience was particularly meaningful because someone was willing to take a chance on me when I was still finding my feet as a performer.",
          "Before then, I had been watching and learning from spoken-word poets such as Suli Breaks, Taylor Mali, Dike Chukwumerije, George the Poet, Graciano Enwerem, Titilope Sonuga and Wana Wana, among others. Their performances exposed me to different possibilities within the art form and expanded my understanding of what spoken-word poetry could achieve.",
          "Another defining chapter of my university experience was becoming the coordinator of the Creative Writers' Workshop while I was in 200 level. I had the responsibility of contributing to the literary community on campus, including planning and curating a festival. It was a significant learning experience that challenged me to think beyond my individual writing practice and consider the importance of creating platforms for other people to express themselves.",
          "Looking back, I realise that I was not only developing as a writer and performer; I was also learning about literary community-building, creative leadership and the importance of making room for emerging voices. It was a beautiful experience and a major learning curve.",
        ],
      },
      {
        q: "What stories shaped you in childhood and your teenage years — books, folktales, songs, film, or the people around you?",
        a: [
          "I grew up on the <em>Ladybird</em> series. Later I found the <em>Lantern</em> series and read it closely. The latter introduced me to Nigeria's great figures and to some of Africa's most remarkable people. They taught me history and culture. They also showed me how individual lives shaped the society I was born into, and they gave me my first sense of who I was.",
        ],
      },
      {
        q: "Oral storytelling is often described as a fading tradition. Do you agree, and how does your own practice relate to it?",
        a: [
          "I would not necessarily describe oral storytelling as a fading tradition. I think it is a tradition undergoing transformation, although I acknowledge that certain aspects of our indigenous storytelling practices are under considerable pressure.",
          "I see the urban oral art — spoken-word poetry — as one of the ways contemporary artists can participate in this continuing conversation between African oral heritage and modern literary expression.",
        ],
      },
      {
        q: "How did you first start getting your work noticed? What habits or strategies proved most effective for you?",
        a: [
          "I think getting one's work noticed requires a combination of consistency, participation, visibility and the willingness to put oneself in spaces where opportunities can emerge.",
          "For me, the journey has involved poetry performances, literary engagements, competitions, fellowships, writing opportunities and media appearances. I have also learnt the importance of taking my work beyond the immediate literary community and engaging with audiences interested in politics, democracy, human rights and social development.",
        ],
      },
      {
        q: "Beyond finances, what have been your biggest challenges as a creative, and how did you navigate them?",
        a: [
          "One of the biggest challenges has been navigating the relationship between artistic integrity and the expectations of the environments in which one creates.",
          "As an artist whose work engages with social and political questions, there are occasions when what you want to say may not necessarily be what an audience, institution or potential patron wants to hear. There is sometimes an expectation that artists should be agreeable, celebratory or accommodating, even when the circumstances demand criticism.",
          "I have had to think carefully about the kind of creative identity I want to establish and the principles I am unwilling to compromise.",
        ],
      },
      {
        q: "What conversations do you hope your work sparks?",
        a: [
          "I hope my work sparks conversations about the kind of societies we are building and the kind of people we are becoming.",
          "I am particularly interested in conversations around human dignity, inequality, democracy, identity, social responsibility and the value we attach to human life.",
        ],
      },
      {
        q: "What role should storytelling and the arts play in challenging social misconceptions in African societies?",
        a: [
          "Many social misconceptions survive because people inherit certain ideas without interrogating their origins. Sometimes, stereotypes become so deeply embedded in our social consciousness that we begin to mistake them for facts.",
          "Art can challenge this by introducing alternative perspectives, documenting experiences and giving visibility to people whose stories are often excluded from dominant narratives.",
        ],
      },
      {
        q: "What does being shortlisted for this Prize mean to you?",
        a: [
          "Being shortlisted also means carrying the consciousness of the people, experiences and environments that have shaped me. I never quite see my creative journey as an isolated personal enterprise. I come from a place, I belong to a history and I draw from a collective experience. Every opportunity to have my work recognised is also an opportunity to bring those experiences into conversations and spaces where they might otherwise remain unencountered. I do not take that responsibility lightly.",
        ],
      },
      {
        q: "What are you working on next, and what are you most excited about for the future?",
        a: [
          "My forthcoming project is one that is more introspective. It is a project about becoming, about understanding the processes, experiences and contradictions that shape who we eventually become.",
          "Call it an attempt to understand the human being beyond the identity the world has come to celebrate. It is about the journey, not just the destination; the person, not just the persona. Ultimately, I want to interrogate the idea of becoming and what it means to live through the experiences that shape us.",
        ],
      },
      {
        q: "What advice would you give a young creative who has a story but isn't sure how to proceed with it?",
        a: [
          "I would tell them to begin.",
          "You do not necessarily need to have the perfect words, the perfect equipment, the perfect platform or the perfect understanding of what the finished work should look like before you start.",
          "Sometimes, the desire to create something extraordinary becomes the very thing that prevents us from creating anything at all.",
        ],
      },
    ],
  },

  {
    slug: "shortlist-spotlight-dorcas-rotimi",
    finalistSlug: "dorcas-rotimi",
    title: "Dorcas Rotimi on Spoken-Word Poetry, Simplicity, and Finding Her Natural Voice",
    kicker: "Shortlist Spotlight",
    excerpt: "Spoken-word poet Dorcas Rotimi speaks about trading imitation for her natural voice, leaving room for audience interpretation, and preparing her debut spoken-word single.",
    discipline: "Spoken-Word Poetry",
    date: "7 December 2026",
    intro: "For Dorcas Rotimi, storytelling lives in the cadence of everyday conversation. Working primarily in spoken-word poetry, she draws on ordinary interactions and personal observations to capture emotions people often feel deeply yet struggle to articulate. Rather than forcing her writing into rigid structures or borrowed performance styles, she lets her pieces find their shape organically — leaving room for listeners to bring their own lives into the work. Here, she talks about trading early imitation for her natural voice, balancing creative momentum with daily responsibilities, and preparing her debut spoken-word single.",
    editorialPhoto: "/images/prize-2026/spotlights/dorcas-rotimi.jpg",
    artworks: [
      { src: "/images/prize-2026/spotlights/dorcas-rotimi-performing.jpg", title: "Performing live at the Port Harcourt Poetry Festival" },
    ],
    qa: [
      {
        q: "When did you first realise you wanted to tell stories through your art, and what sparked your interest?",
        a: [
          "Honestly, I can't point to one exact moment because I've been a storyteller for as long as I can remember. I think it's just that my art form has evolved considerably over the years, with spoken-word poetry being the most recent expression of that evolution. There's something about using colourful language, rhythm and expression to communicate an idea or feeling that sometimes a written piece alone cannot quite capture. I think the realisation came quite subtly through my everyday interactions with people. I noticed that the things I said often resonated with them, and I would get compliments about how relatable, expressive and persuasive I was when I spoke. At some point, I began to see that there was something in that ability worth exploring creatively, and that was part of what drew me to spoken word.",
        ],
      },
      {
        q: "How would you describe your body of work to someone encountering it for the first time?",
        a: [
          "I'd describe my work as intimate, relatable and emotive. A lot of it is drawn from personal experiences, everyday interactions and observations, but I think there's something universal about the things we experience as human beings. So, I take these seemingly ordinary moments and explore them in ways that make people feel something, perhaps something they've felt before but couldn't quite put into words, or something they've been longing to experience.",
        ],
      },
      {
        q: "Can you walk us through your creative process, from idea to finished work?",
        a: [
          "I don't think I have a rigid structure to my creative process. I'm not necessarily someone who says, \"This is where I want to start, this is where I want to go, and this is how I want to get there.\" Usually, an idea, an experience or even a passing thought catches my attention, and I just start writing about it. More often than not, as I'm writing, that initial thought begins to expand and connect to other things. So, a lot of my pieces are essentially a collection of different moments, thoughts and observations that might seem unrelated at first but eventually come together to speak to one central idea.",
          "I'm also quite intentional about leaving room for interpretation. I like to write in a way that allows people to bring their own experiences and understanding to a piece. Two people can encounter the same work and take completely different things away from it, and I find that quite interesting. I'm also very particular about simplicity and relatability. I want people to be able to connect with what I'm saying without having to work too hard to understand it. So, in a way, my work finds its shape as I write.",
        ],
      },
      {
        q: "How have your style, delivery or process evolved over time?",
        a: [
          "In the very early stages, my delivery was somewhat influenced by the spoken-word poets I listened to and consumed a lot of. It wasn't necessarily a complete imitation, but I could recognise traces of those influences in the way I performed my work. As I progressed, though, I gradually started finding my own voice. I became more intentional about how I wanted to communicate. I thought, why not just say my words the way I would naturally say them, and then bring in elements like rhythm, pauses and emphasis to give them that poetic feel? Eventually, I wasn't trying to fit my words into a particular style anymore; I was finding ways to make the poetry work with my natural expression. I don't think I'm exactly where I want to be yet, and I imagine my style will continue to evolve, but I really like where I am now. There's a sense of familiarity when I hear myself perform. That alone is satisfying.",
        ],
      },
      {
        q: "What do you hope people feel or take away from your work?",
        a: [
          "More than anything, I want people to feel seen, heard and understood through my work. I want them to find something in my work that reflects how they see or understand themselves or their experiences, something that makes them feel that somebody gets it.",
        ],
      },
      {
        q: "Who or what has shaped your creative journey?",
        a: [
          "One person whose work has influenced my creative journey is Andrea Gibson. I read and listen to a lot of their poetry. I wouldn't say our styles are exactly the same, but there's something about the way they use poetry to make people feel things that really resonates with me. That's something I've always admired about their work, and it's definitely shaped how I think about the kind of poetry I want to create.",
        ],
      },
      {
        q: "What stories shaped you in childhood and your teenage years — books, folktales, songs, film, or the people around you?",
        a: [
          "I was more drawn to music during my teenage years, particularly artists who used music to tell stories. One album that really stood out to me was <em>The Pains of Growing</em> by Alessia Cara. I could relate to a lot of the experiences and emotions explored in the album, especially the pains and uncertainties that come with growing up. That element of relatability has always been important to me, and experiences like that shaped how I came to appreciate storytelling through art.",
        ],
      },
      {
        q: "Oral storytelling is often described as a fading tradition. Do you agree, and how does your own practice relate to it?",
        a: [
          "I believe art never really fades; it simply changes form. People still listen to music, poetry and other forms of storytelling, even if the ways we experience them have evolved over time. I see my own art, spoken-word poetry, as part of that evolution — a continuation of the age-old tradition of telling stories through spoken expression, just in a different form.",
        ],
      },
      {
        q: "How did you first start getting your work noticed? What habits or strategies proved most effective for you?",
        a: [
          "Consistency has been the biggest factor for me. I started by sharing my poetry on social media, and I made a conscious effort to keep putting my work out there. I didn't necessarily have a complicated strategy; I just kept writing, sharing and showing up. Over time, that consistency helped more people discover my work.",
        ],
      },
      {
        q: "Beyond finances, what have been your biggest challenges as a creative, and how did you navigate them?",
        a: [
          "I don't think we can completely separate the financial aspect from the other challenges because, in many ways, they are connected. One of my biggest challenges has been maintaining a steady creative momentum. I think creativity is influenced by both intrinsic and external factors, and sometimes, the reality of having to make a living means you have to take up a job or other responsibilities. Depending on how demanding or flexible those commitments are, they can affect the time, energy and even the mental space you have to create. I've had to learn to work around that reality, be intentional about making time for my creative work and understand that productivity doesn't always look the same. Sometimes, navigating the creative journey is simply about finding ways to keep going, even when you can't give it as much as you'd like.",
        ],
      },
      {
        q: "What conversations do you hope your work sparks?",
        a: [
          "The first thing I really hope to achieve with my work is to make people feel seen and understood. I want people to come across my work and find parts of their own experiences in it, especially experiences they may have struggled to put into words or felt alone in. I hope that creates room for conversations, where people feel comfortable sharing their stories and connecting with others who have had similar experiences. Beyond that, I'd love for my work to make people think differently, question certain things and perhaps become a little more understanding of experiences outside their own.",
        ],
      },
      {
        q: "What role should storytelling and the arts play in challenging social misconceptions in African societies?",
        a: [
          "I believe storytelling does more than just entertain. Creatives have the ability to make people see beyond mere assumptions and question certain things society has come to accept without really understanding them. Sometimes, when people see things from another person's perspective through a story, it helps them understand experiences they may never have considered before. I think that's what makes the arts so powerful; they can challenge how people think, open up important conversations and gradually change the way society views certain people and social issues.",
        ],
      },
      {
        q: "What does being shortlisted for this Prize mean to you?",
        a: [
          "A lot, honestly. It's enough motivation to keep going. It reassures me that I'm putting out work that resonates with people and that its impact, however small, is being felt by those who come across it. That's a really good feeling, especially in a creative journey where you're often putting your work out there without knowing how far it will go or who it will reach. Sometimes, that little bit of validation is all you need to keep taking chances and putting yourself out there. So, I'd say I've picked up my dice again, and I'm ready to roll.",
        ],
      },
      {
        q: "What are you working on next, and what are you most excited about for the future?",
        a: [
          "Currently, I'm working on my first spoken-word single. It's a poem centred on identity and the refusal to be anything less than you desire to be. I'm really excited about this next stage of my creative journey because I feel like I'm gradually finding my footing. A lot of my recent work has been experimental; I've been exploring different forms of expression, figuring out what works for me and, more importantly, the kind of art I want to put out into the world. I think I now have a clearer sense of direction, and that comes with a lot of work, but it's the kind of work I'm genuinely excited about. It's challenging, of course, but also interesting and fulfilling. More importantly, having this clarity gives me a better sense of what I'm capable of creating and how I can make work that connects with people in meaningful ways. So, I have a feeling the next few years will be quite exciting, and I'm looking forward to seeing what comes out of them.",
        ],
      },
      {
        q: "What advice would you give a young creative who has a story but isn't sure how to proceed with it?",
        a: [
          "Just start. Some answers will never come unless you start.",
        ],
      },
    ],
  },

  {
    slug: "shortlist-spotlight-nengi-adoki",
    finalistSlug: "nengi-adoki",
    title: "Nengi Adoki on Refusing to Choose Between Stage, Screen, and Tech",
    kicker: "Shortlist Spotlight",
    excerpt: "Actor, writer, producer, and technologist Nengi Adoki discusses crowdfunding Nigeria's first web series, building The AI Africa Wants, and why refusing to choose between her passions was the right decision.",
    discipline: "Film, Theatre & Digital Storytelling",
    date: "7 December 2026",
    editorialPhoto: "/images/prize-2026/spotlights/nengi-adoki/most-toasted-girl-onset.jpg",
    artworks: [
      { src: "/images/prize-2026/spotlights/nengi-adoki/most-toasted-girl-s2-poster.jpg", title: "The Most Toasted Girl, Season 2" },
      { src: "/images/prize-2026/spotlights/nengi-adoki/blocked-poster.jpg", title: "BLØCKED — A Nigerian/Kenyan Co-Production" },
      { src: "/images/prize-2026/spotlights/nengi-adoki/juju-stories-still.jpg", title: "JUJU STORIES, 74th Locarno Film Festival" },
      { src: "/images/prize-2026/spotlights/nengi-adoki/ai-africa-wants-workshop.jpg", title: "From AI Fear to Fluency II, The AI Africa Wants" },
    ],
    intro: "For Nengi Adoki, storytelling has never been confined to a single medium. From choreographing sold-out university stage shows in Port Harcourt and starring in Locarno-winning cinema to crowdfunding Nigeria's first web series, <em>The Most Toasted Girl</em>, and building <em>The AI Africa Wants</em>, her work sits at the meeting point of performance, honest lived experience, and African technological agency. Here, she reflects on validating creative ideas through truth, honouring her father's legacy, and why refusing to choose between her passions was the right decision.",
    qa: [
      {
        q: "When did you first realise you wanted to tell stories through your art, and what sparked your interest?",
        a: [
          "I've told stories for as long as I can remember. As a quiet toddler who didn't use many words, I told them through song. As a teenager and young adult, I told them through dance. Music and movement didn't require me to speak much, and for a long time my art lived in the unsaid.",
          "That changed when I decided to pursue my creativity with intention. At 19, I wrote my first creative piece at university, <em>Sync Afrique</em>, a stage show I created, wrote, choreographed and publicised. 200 people paid for seats at the first one. By the fifth year, it drew 1,500.",
          "I went on to study performing arts at Sheridan College, and that is where something shifted. My late teacher told me that what I had could not be taught. He told me to stop playing around and get to acting. I carried that with me, without ever letting go of my interests in technology and communications. I decided to hold space for all three, and I have done so ever since.",
          "So there was no single defining moment. I have always been a storyteller, and I still am.",
        ],
      },
      {
        q: "How would you describe your body of work to someone encountering it for the first time?",
        a: [
          "I'd describe my work as a reflective, nuanced portrait of a Nigerian woman coming of age while reaching for greatness in the world. My work champions, protects and celebrates women, especially African women, and by extension African people.",
          "You can see that in <em>The Most Toasted Girl</em>, the web series I created, wrote, produced and starred in, and in <em>BLØCKED</em>, the Kenyan-Nigerian vertical drama I co-wrote and co-produced. As an actor, it shapes the roles I take on, from <em>JUJU STORIES</em> to <em>The Men's Club</em>.",
          "On the technology side, my work explores what it means to be African and building in a world where most of the tools are made elsewhere: what representation looks and feels like, and how we build connections that prioritise the success of people of African descent. That is the heart of <em>The AI Africa Wants</em>. Across everything, I tell stories and build platforms that project African greatness.",
          "It is also funny, because humour is how so many of us get through life in Lagos, and it is how audiences let the harder truths in.",
        ],
      },
      {
        q: "Can you walk us through your creative process, from idea to finished work?",
        a: [
          "I've created work for many platforms: the stage, the screen, podcasts and live conversations. Most of it starts with, and is shaped by, lived experience.",
          "<em>The Most Toasted Girl</em>, for instance, was born out of my own life in Lagos as a young, single woman trying to make it there, having been born in Port Harcourt. I also paid attention to the stories other women shared with me along the way, and each episode drew on their experiences as well as mine.",
          "Day to day, my process starts with journaling. Every morning I write two to three pages of everything on my mind, without pressure. Once I have some white space in my head, I can start to see what I want to make.",
          "Then I decide what form the story needs, and the form shapes the writing. The Most Toasted Girl began as episodes of three to five minutes, so every scene had to land quickly. In Season 2, I used familiar Nollywood conventions, like the “one chance” scam and the “Nollybabes” archetype, as storytelling devices, putting older Nollywood in conversation with today’s. On BLØCKED, the actors performed to each other over video calls between Kenya and Nigeria, and we wrote that constraint into the story until it became the show’s visual language. Once I know the form, I write a first draft without judgement and fine-tune as I go. When it feels close to ready, I bring in editors and people I trust.",
          "<em>The AI Africa Wants</em>, a live conversation series now being developed into a podcast, grew out of the digital divide I saw while working in tech, training software developers. So many digital solutions were created elsewhere and positioned Africans as consumers rather than builders. They often weren't native to African environments and didn't consider what access and problem solving look like from an African perspective. <em>The AI Africa Wants</em> encourages Africans to think and build together in ways that are native to us.",
          "As an actor, I'm drawn to the same thing: stories that centre the African female perspective.",
        ],
      },
      {
        q: "How have your style, delivery or process evolved over time?",
        a: [
          "These days, it matters to me that the problems I'm trying to solve as a creator, technologist and performer actually exist. I try not to invent solutions that ignore what came before them. A lot of my work is data-informed, because I believe problems are better solved when their solutions are accurate, not just imagined.",
          "When I created <em>The Most Toasted Girl</em>, I had the idea for ten 30-minute episodes. Instead, I validated it first with episodes of three to five minutes. We released the first three, and in the fourth I told the audience we had run out of money to make more, and that we would continue if they wanted to see it. They did. We crowdfunded the rest on Indiegogo and became the first web series in Nigeria to do so successfully.",
          "There's something refreshing about approaching the work honestly and prioritising truth, both the data and where you actually are. It helps me as an actor too. When a performance is dishonest about what it's portraying, the audience feels it, and the character becomes hard to watch.",
          "The same approach shaped <em>The AI Africa Wants</em>. We started as a platform to discuss big ideas about AI and technology in Africa. Our surveys showed that people cared about those ideas, but they also wanted real, accessible ways to use AI productively. So we added live workshops.",
          "Authenticity, data and honesty. That is how my process has evolved.",
        ],
      },
      {
        q: "What do you hope people feel or take away from your work?",
        a: [
          "I hope people who experience my work feel unafraid to create exactly where they are. I hope they feel limitless in what they can accomplish, and not boxed in by external or internal expectations. For African women especially, I hope they see themselves reflected with care and in full.",
          "And I hope they understand that the journey isn't only the finished product. It includes the building too. The work is the doing and the done.",
        ],
      },
      {
        q: "Who or what has shaped your creative journey?",
        a: [
          "My creative journey is inspired by my late father. He was a creative who had to choose. He chose a life that guaranteed my comfort, and he kept singing, dancing and performing as hobbies. I feel truly indebted to him for giving me a life where I didn't have to choose, only to become.",
          "Because of him, I want to nurture spaces that don't force anyone to choose between being creative and being \"responsible\". To be creative is to be responsible. I want an ecosystem, in the arts and beyond, where parents don't hold their breath when their children decide that creativity is what they want.",
        ],
      },
      {
        q: "What stories shaped you in childhood and your teenage years — books, folktales, songs, film, or the people around you?",
        a: [
          "<em>The Sound of Music</em>. I've watched the film and seen it live on stage. The dancing, singing and acting were brilliant on their own, but so was the subject matter. It layers romance, religion, politics and family life around a woman, Maria, who is high-spirited and moves through her own coming of age with a determination that the seriousness of the world around her fails to suppress.",
          "Though it's set in Austria, I felt many layers of connection to it watching as a child in Port Harcourt. It was also a time of fellowship for my family. We would get up to perform and sing along. Thrilled, my father created more ways for us to perform, asking us to do similar numbers at the Christmas carols he coordinated at our house every year.",
          "That was my first introduction to storytelling and performance, and it has only grown since. Looking back, I think Maria is part of why I keep returning to stories of women coming of age on their own terms.",
        ],
      },
      {
        q: "Oral storytelling is often described as a fading tradition. Do you agree, and how does your own practice relate to it?",
        a: [
          "I think, like most art forms, oral storytelling is evolving. In my opinion, it is the foundation for praise singing in Yoruba culture, spoken word, rap and much more. My niece would still rather have you read a book to her than watch anything on a screen.",
          "Some of my best childhood moments were with my family, when we turned off the lights and hid under the sheets with torches, telling stories and dramatising them. Sometimes we abandoned the popular stories for ones we made up on the spot. So while oral storytelling is changing, I wouldn't call it fading.",
          "In my own practice, I've often favoured audio. I released a five-episode podcast on my YouTube channel telling the behind-the-scenes story of how we made <em>The Most Toasted Girl</em>. Now, with <em>The AI Africa Wants</em>, I plan to use audio again through a podcast about AI in Africa. I think it's healthy for the way we tell stories to keep evolving. It brings more creativity, more access and more leverage.",
        ],
      },
      {
        q: "How did you first start getting your work noticed? What habits or strategies proved most effective for you?",
        a: [
          "My work has been noticed at every stage I've shared it, starting in secondary school, where I used dance to connect. I started a cheerleading group at my school, then joined other dance troupes. Later I created multiple stage shows, and then went on to study performing arts, where my work grew to include every form of expression. That is where I finally understood myself as a multidisciplinary artist and embraced it.",
          "When <em>JUJU STORIES</em>, the anthology film I acted in, screened in the Main Competition at the 74th Locarno Film Festival and went on to win the Boccalino d'Oro for Best Film, I was ecstatic. <em>The Most Toasted Girl</em> brought a different kind of attention: an audience who crowdfunded it, more than 20,000 YouTube subscribers and a Best Web Series nomination at the 2023 Dakar Series Festival.",
          "My main strategy has been to make sure each piece of work is better than the last one I put out. That way, the only person I'm competing with is the last version of me.",
        ],
      },
      {
        q: "Beyond finances, what have been your biggest challenges as a creative, and how did you navigate them?",
        a: [
          "My biggest challenge as a creative is making sure I never stop creating, whether I feel like it or not. Whether the finances exist or not. Whether people are watching or not. Whether I think I have something to say or not. Whether Nigeria is working or not.",
          "I navigate it by treating creating as a practice, not a mood. I keep showing up, even when no one is watching. Just keep creating.",
        ],
      },
      {
        q: "What conversations do you hope your work sparks?",
        a: [
          "I want people to know that even when things feel quiet, there's always a small step they can take, and that their best work is still to come. I want people to be inspired to remove the boxes in their own lives, to create outside them or inside them, and see what becomes possible.",
          "I also want people to appreciate art and technology, and the fact that they can coexist in real time.",
        ],
      },
      {
        q: "What role should storytelling and the arts play in challenging social misconceptions in African societies?",
        a: [
          "I think storytelling in African contexts needs to centre African experiences in ways that honour every kind of African who exists. When every kind of African gets to see themselves told truthfully, it becomes much harder to hold narrow ideas about who we are or who belongs.",
          "The misconception I push against most is that creativity isn’t a responsible career. My father lived with that belief and chose comfort over his art. His choice was understandable. Creativity existed in his time, but with far less structure and support than it has now. Even today, Nollywood still needs more structure. Things are simply relatively better. Every project I build, from a crowdfunded web series to a community of people learning about AI together, is my way of showing that a creative life can be a responsible one, and of helping build the structure it still needs.",
          "To honour every kind of African, storytellers in Africa have to ignore outside voices trying to dictate who we should be. We need to let go of anything that isn't authentic to our unique experiences and focus on who we are, unapologetically.",
          "At a higher level, this means creating our own channels for how we distribute our stories, whether films, books or podcasts, and guarding them jealously. Crowdfunding and distributing <em>The Most Toasted Girl</em> on our own terms taught me how much power there is in owning the route to your audience.",
        ],
      },
      {
        q: "What does being shortlisted for this Prize mean to you?",
        a: [
          "It means I get to keep creating, and keep inspiring others to do the same.",
          "It also feels like recognition of the whole of what I do. I've spent my life refusing to choose between performing, writing, producing and building in technology. Being shortlisted for a storytelling prize, for all of it together, tells me that refusing to choose was the right decision.",
        ],
      },
      {
        q: "What are you working on next, and what are you most excited about for the future?",
        a: [
          "I'm currently working on a live version of <em>The Most Toasted Girl</em> for February in Lagos: an interactive play where audiences can meet her in person. I'm producing it and performing in it. I'm really excited that its earnings could fund a third season of the show. Further ahead, I'd like to step into directing, starting with a short film of my own.",
          "I'm also building out <em>The AI Africa Wants</em> into a resource where any African thinking about building in a technologically advanced world can quickly find everything they need to thrive in today's digital world.",
        ],
      },
      {
        q: "What advice would you give a young creative who has a story but isn't sure how to proceed with it?",
        a: [
          "I'm not big on advice, because we each have our own unique paths. What has always helped me is honouring the fact that there's a story to begin with. If I think it's worth creating, I do something small each day to make it happen.",
          "Small steps add up. <em>The Most Toasted Girl</em> started as three-minute episodes and became two seasons.",
        ],
      },
    ],
  },

  {
    slug: "shortlist-spotlight-oyin-osikoya",
    finalistSlug: "oyin-osikoya",
    title: "Oyin Osikoya on Visual Empathy and Giving Voice to Untold Stories",
    kicker: "Shortlist Spotlight",
    excerpt: "Visual artist Oyin Osikoya reflects on discovering visual storytelling during the pandemic, documenting her growth in public, and preparing for her first solo exhibition in 2027.",
    discipline: "Visual Art & Illustration",
    date: "7 December 2026",
    intro: "For Oyin Osikoya, art begins where words fall short. Sparked by a single painting she encountered during the pandemic, her visual practice explores the quiet, often unspoken realities of mental health, heartbreak, body image, and societal expectation. Working spontaneously — sometimes bringing a 1 a.m. idea straight to life — and documenting her growth openly online, she creates work designed to cultivate empathy and remind viewers they are not alone. Here, she reflects on her mother's unwavering support, overcoming self-doubt, and preparing for her first solo exhibition in 2027.",
    artworks: [
      { src: "/images/prize-2026/spotlights/oyin-osikoya/end-child-marriage.jpg", title: "End Child Marriage" },
      { src: "/images/prize-2026/spotlights/oyin-osikoya/african-hair.jpg", title: "African Hair Belongs in African Schools" },
      { src: "/images/prize-2026/spotlights/oyin-osikoya/i-knew-better.jpg", title: "I Knew Better, Yet Here I Am" },
      { src: "/images/prize-2026/spotlights/oyin-osikoya/graduation-day.jpg", title: "It's Graduation Day" },
    ],
    qa: [
      {
        q: "When did you first realise you wanted to tell stories through your art, and what sparked your interest?",
        a: [
          "Funny enough, it was during COVID-19. I was scrolling through Instagram when I came across a painting of a young child protesting against bad governance. It had a huge impact on me, and I realised that although I had heard and seen stories about young people protesting, seeing that reality in a painting felt completely different.",
          "It made me understand the power of visual storytelling, and I became interested in using my art to communicate stories that words alone sometimes struggle to express.",
        ],
      },
      {
        q: "How would you describe your body of work to someone encountering it for the first time?",
        a: [
          "I would describe my work as an exploration of untold stories and shared human experiences.",
          "There are so many feelings and situations people struggle to talk about because of shame, fear or societal expectations. These are the stories I find myself drawn to. I want my work to make people feel seen while also helping others understand experiences outside their own.",
        ],
      },
      {
        q: "Can you walk us through your creative process, from idea to finished work?",
        a: [
          "My creative process is quite spontaneous. Once I get an idea that excites me, I try to execute it immediately. If I get an idea for a video at 1 a.m., I'll probably start working on it at 1 a.m.",
          "I've learnt that postponing ideas often means forgetting them or losing interest. Of course, some projects require more planning, but I generally like to act on inspiration while it's still fresh.",
        ],
      },
      {
        q: "How have your style, delivery or process evolved over time?",
        a: [
          "When I first started drawing, I was primarily focused on improving my technical skills, but over time, I've become more interested in the stories behind my work and what I want people to take away from them. I've also started experimenting with larger-scale pieces and developing collections around specific themes. I'm gradually moving from simply creating drawings to building intentional bodies of work.",
        ],
      },
      {
        q: "What do you hope people feel or take away from your work?",
        a: [
          "I hope people feel seen, and I hope they develop more empathy. For someone who relates to a particular piece, I want them to know they aren't alone in their experience. For someone who doesn't, I hope the work helps them understand a perspective different from their own. Not every story has to be yours for you to care about it.",
        ],
      },
      {
        q: "Who or what has shaped your creative journey?",
        a: [
          "My mother, without a doubt. She's been my biggest supporter from the very first time I picked up a pencil. She's bought most of the art supplies I've needed, supported my social media journey and has always been someone I can lean on. I genuinely wouldn't be where I am today without her support, and I'm forever grateful.",
        ],
      },
      {
        q: "What stories shaped you in childhood and your teenage years — books, folktales, songs, film, or the people around you?",
        a: [
          "I watched a lot of <em>Barbie</em> movies growing up, and I think they influenced me more than I realised. A recurring theme was that Barbie always had something she wanted to achieve, and regardless of the challenges she faced, she kept going. Those stories instilled a sense of possibility in me and made me believe I could pursue anything I set my mind to.",
        ],
      },
      {
        q: "Oral storytelling is often described as a fading tradition. Do you agree, and how does your own practice relate to it?",
        a: [
          "I think oral storytelling is evolving rather than disappearing. Growing up in an African society, storytelling has always been an important part of how we preserve history, pass down knowledge and connect generations. Today, we're simply finding new ways to tell stories through film, music, writing, social media and visual art.",
        ],
      },
      {
        q: "How did you first start getting your work noticed? What habits or strategies proved most effective for you?",
        a: [
          "From the very first day I started creating art and writing, I shared my work on social media, even when I wasn't particularly good. I saw it as an opportunity to document my growth and get my name out there. It's been incredibly effective. I've received opportunities simply because someone came across my work online and recommended me for a position or project. I've learnt that you don't have to wait until you're exceptional before putting your work out there.",
        ],
      },
      {
        q: "Beyond finances, what have been your biggest challenges as a creative, and how did you navigate them?",
        a: [
          "My biggest challenges have definitely been self-doubt and comparison. There are so many talented creatives in the world, and sometimes seeing incredible work makes me question whether what I'm creating is good enough. But I've had to remind myself that someone else's talent isn't the absence of mine. My work has its own value because it comes from my experiences, perspective and imagination. I've learnt to appreciate other people's work without diminishing my own.",
        ],
      },
      {
        q: "What conversations do you hope your work sparks?",
        a: [
          "I hope my work encourages conversations about experiences people often struggle to talk about, whether it's body image, heartbreak, mental health or societal expectations. These are things many people experience privately but rarely feel comfortable discussing. I want my art to create room for those conversations and remind people that they're not alone in what they're going through.",
        ],
      },
      {
        q: "What role should storytelling and the arts play in challenging social misconceptions in African societies?",
        a: [
          "I believe art has the power to challenge how we see and understand the world. In many African societies, certain subjects are difficult to discuss because of cultural expectations, stigma or fear of judgement. Through art, literature, film and music, we can introduce different perspectives, challenge harmful stereotypes and humanise experiences that are often misunderstood.",
        ],
      },
      {
        q: "What does being shortlisted for this Prize mean to you?",
        a: [
          "It's honestly such a surreal feeling. I applied with very little expectation because I simply enjoy putting myself out there and trying my luck. Being shortlisted means a lot because it's a reminder that the work I'm doing is worth putting out into the world. As a creative, recognition like this is incredibly encouraging, and I'm genuinely grateful for the opportunity.",
        ],
      },
      {
        q: "What are you working on next, and what are you most excited about for the future?",
        a: [
          "I'm currently working towards my first solo art exhibition, which I'm planning to hold in late 2027. The exhibition will explore the experiences and private moments people don't always feel comfortable talking about. I've started documenting the entire process, from developing the concept to creating the artworks and preparing for the exhibition. I'm excited to see how it all comes together.",
        ],
      },
      {
        q: "What advice would you give a young creative who has a story but isn't sure how to proceed with it?",
        a: [
          "My advice would be to start, even if you don't have everything figured out. You don't need perfect equipment, exceptional skills or a fully developed plan to begin telling your story. Document your growth, put yourself out there and give people the opportunity to discover what you create. You never know whose life your work might touch.",
        ],
      },
    ],
  },
];

export function getSpotlight(slug: string): SpotlightArticle | undefined {
  return spotlights.find((s) => s.slug === slug);
}

export function getSpotlightByFinalistSlug(finalistSlug: string): SpotlightArticle | undefined {
  return spotlights.find((s) => s.finalistSlug === finalistSlug);
}
