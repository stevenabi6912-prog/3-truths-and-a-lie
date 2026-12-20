/* Rounds 1-50. Each R(...) is: truth, reference, truth, reference, truth, reference, THE LIE, why it is the lie.
   All wording follows the King James Version. */
window.TTL_ROUNDS = [];
window.R = function (t1, r1, t2, r2, t3, r3, lie, note) {
  window.TTL_ROUNDS.push({ truths: [{ text: t1, ref: r1 }, { text: t2, ref: r2 }, { text: t3, ref: r3 }], lie: { text: lie, note: note } });
};

R(`He spat on the ground, and made clay of the spittle, and anointed the eyes of a blind man.`, `John 9:6`,
  `He put his fingers into a deaf man's ears, and he spit, and touched his tongue.`, `Mark 7:33`,
  `He took a blind man by the hand, and led him out of the town.`, `Mark 8:23`,
  `He laid his hands upon a lamb that was lame, and it leaped up and walked.`, `Scripture never records Jesus healing an animal.`);

R(`He rebuked the wind, and said unto the sea, "Peace, be still."`, `Mark 4:39`,
  `He went unto his disciples in the fourth watch of the night, walking on the sea.`, `Matthew 14:25`,
  `He told Peter to cast an hook, and to find a piece of money in the mouth of a fish.`, `Matthew 17:27`,
  `He smote the waters of Jordan, and they were divided hither and thither.`, `Elijah and Elisha did this, not Jesus (2 Kings 2:8, 14).`);

R(`He made a scourge of small cords, and drove the sheep and the oxen out of the temple.`, `John 2:15`,
  `He overthrew the tables of the moneychangers, and the seats of them that sold doves.`, `Matthew 21:12`,
  `He would not suffer that any man should carry any vessel through the temple.`, `Mark 11:16`,
  `He took hold of the veil of the temple, and rent it in twain with his own hands.`, `The veil was rent when he died, not by his hands (Matthew 27:51).`);

R(`He took a damsel by the hand, and said unto her, "Talitha cumi."`, `Mark 5:41`,
  `He touched the bier of a widow's son, and said, "Young man, I say unto thee, Arise."`, `Luke 7:14`,
  `He cried with a loud voice, "Lazarus, come forth."`, `John 11:43`,
  `He kneeled down, and prayed, and turning to the body said, "Tabitha, arise."`, `Peter did this, not Jesus (Acts 9:40).`);

R(`He stooped down, and with his finger wrote on the ground.`, `John 8:6`,
  `Being wearied with his journey, he sat on a well.`, `John 4:6`,
  `He sat over against the treasury, and beheld how the people cast money in.`, `Mark 12:41`,
  `He sat at the gate of the temple, and gave alms to them that begged.`, `Scripture never records Jesus giving alms at the temple gate.`);

R(`He was in the hinder part of the ship, asleep on a pillow.`, `Mark 4:38`,
  `Rising up a great while before day, he departed into a solitary place, and there prayed.`, `Mark 1:35`,
  `He went out into a mountain, and continued all night in prayer to God.`, `Luke 6:12`,
  `He was in mount Sinai forty days and forty nights, and did neither eat bread, nor drink water.`, `That was Moses (Exodus 34:28). Jesus fasted in the wilderness (Matthew 4:1-2).`);

R(`He made the water wine at a marriage in Cana of Galilee.`, `John 2:1-11`,
  `He fed four thousand men with seven loaves and a few little fishes.`, `Matthew 15:34-38`,
  `He told the disciples to cast the net on the right side of the ship.`, `John 21:6`,
  `He filled the empty vessels of a poor widow with oil, that she might pay her debt.`, `Elisha did this, not Jesus (2 Kings 4:1-7).`);

R(`He put forth his hand, and touched a leper, saying, "I will; be thou clean."`, `Matthew 8:3`,
  `He cleansed ten lepers, and only one of them turned back to give him thanks.`, `Luke 17:12-17`,
  `He told a blind man, "Go, wash in the pool of Siloam."`, `John 9:7`,
  `He told a leper, "Go and wash in Jordan seven times, and thou shalt be clean."`, `Elisha sent this word to Naaman (2 Kings 5:10).`);

R(`He touched the ear of the high priest's servant, and healed him.`, `Luke 22:51`,
  `He stood over Simon's wife's mother, and rebuked the fever; and it left her.`, `Luke 4:38-39`,
  `He laid his hands on a woman which was bowed together eighteen years, and she was made straight.`, `Luke 13:11-13`,
  `He took a lame man by the right hand at the gate of the temple which is called Beautiful, and lifted him up.`, `Peter did this, not Jesus (Acts 3:2-7).`);

R(`He healed a man which had the dropsy on the sabbath day.`, `Luke 14:2-4`,
  `He healed a man with a withered hand in the synagogue.`, `Mark 3:1-5`,
  `He healed a man which had an infirmity thirty and eight years.`, `John 5:5-9`,
  `He drew an ox out of a pit on the sabbath day, and healed it of its hurt.`, `He spoke of pulling an ox out of a pit (Luke 14:5), but Scripture never records him healing an animal.`);

R(`He gave the unclean spirits leave to enter into a herd of swine.`, `Mark 5:13`,
  `He had cast seven devils out of Mary called Magdalene.`, `Luke 8:2`,
  `He rebuked an unclean spirit in the synagogue, saying, "Hold thy peace, and come out of him."`, `Mark 1:25`,
  `He cast a spirit of divination out of a damsel which brought her masters much gain.`, `Paul did this, not Jesus (Acts 16:16-18).`);

R(`He took the cup, and gave thanks, and gave it to the disciples.`, `Matthew 26:27`,
  `He rose from supper, and laid aside his garments; and took a towel, and girded himself.`, `John 13:4`,
  `He dipped a sop, and gave it to Judas Iscariot.`, `John 13:26`,
  `He took a horn of oil, and anointed the head of Peter in the midst of the disciples.`, `Never recorded. Samuel anointed David this way (1 Samuel 16:13).`);

R(`He was withdrawn from the disciples about a stone's cast, and kneeled down, and prayed.`, `Luke 22:41`,
  `His sweat was as it were great drops of blood falling down to the ground.`, `Luke 22:44`,
  `He found the disciples asleep, and said, "What, could ye not watch with me one hour?"`, `Matthew 26:40`,
  `He kissed Judas, and said unto him, "Friend, I forgive thee."`, `Judas kissed Jesus (Matthew 26:49). Jesus said, "Friend, wherefore art thou come?"`);

R(`He held his peace before the high priest.`, `Matthew 26:63`,
  `He turned, and looked upon Peter after the cock crew.`, `Luke 22:61`,
  `They gave him to drink wine mingled with myrrh: but he received it not.`, `Mark 15:23`,
  `He stood before Herod, and said unto him, "Thou art a fox."`, `He called Herod "that fox" to others (Luke 13:32), but before Herod he answered nothing (Luke 23:9).`);

R(`He said from the cross, "Father, forgive them; for they know not what they do."`, `Luke 23:34`,
  `He said from the cross, "I thirst."`, `John 19:28`,
  `He said from the cross, "To day shalt thou be with me in paradise."`, `Luke 23:43`,
  `He said from the cross, "The LORD is my shepherd; I shall not want."`, `David wrote this (Psalm 23:1). On the cross Jesus quoted Psalm 22:1.`);

R(`When he was risen, he appeared first to Mary Magdalene.`, `Mark 16:9`,
  `He took bread, and blessed it, and brake it at Emmaus; and their eyes were opened.`, `Luke 24:30-31`,
  `He did eat a piece of a broiled fish, and of an honeycomb, before the disciples.`, `Luke 24:42-43`,
  `He appeared unto Pilate in the judgment hall, and shewed him his hands and his side.`, `Never recorded. He shewed his hands and his side to the disciples (John 20:20).`);

R(`He breathed on the disciples, and said, "Receive ye the Holy Ghost."`, `John 20:22`,
  `He said to Thomas, "Reach hither thy finger, and behold my hands."`, `John 20:27`,
  `He lifted up his hands, and blessed them, and was carried up into heaven.`, `Luke 24:50-51`,
  `He went up by a whirlwind into heaven, with a chariot of fire, and horses of fire.`, `That was Elijah (2 Kings 2:11). A cloud received Jesus (Acts 1:9).`);

R(`At twelve years old he was found in the temple, sitting in the midst of the doctors.`, `Luke 2:42-46`,
  `He went down to Nazareth, and was subject unto his parents.`, `Luke 2:51`,
  `He came from Nazareth of Galilee, and was baptized of John in Jordan.`, `Mark 1:9`,
  `He hewed timber, and built a ship for Zebedee the father of James and John.`, `He was called "the carpenter" (Mark 6:3), but nothing he built is recorded.`);

R(`He was led up of the Spirit into the wilderness to be tempted of the devil.`, `Matthew 4:1`,
  `He was with the wild beasts; and the angels ministered unto him.`, `Mark 1:13`,
  `He answered the tempter, "It is written, Man shall not live by bread alone."`, `Matthew 4:4`,
  `He commanded the stones of the wilderness, and they were made bread for the hungry.`, `The devil tempted him to do this, and he refused (Matthew 4:3-4).`);

R(`In the synagogue at Nazareth he stood up for to read from the book of the prophet Esaias.`, `Luke 4:16-17`,
  `He entered into Simon's ship, and sat down, and taught the people out of the ship.`, `Luke 5:3`,
  `Seeing the multitudes, he went up into a mountain, and taught them.`, `Matthew 5:1-2`,
  `He stood upon a pinnacle of the temple, and preached unto the multitude below.`, `The devil set him on a pinnacle of the temple (Matthew 4:5), but he never preached from it.`);

R(`He saw Nathanael under the fig tree, before that Philip called him.`, `John 1:48`,
  `He saw Matthew sitting at the receipt of custom, and said unto him, "Follow me."`, `Matthew 9:9`,
  `He surnamed James and John Boanerges, which is, The sons of thunder.`, `Mark 3:17`,
  `He surnamed Thomas Didymus, which is, The twin.`, `Thomas was called Didymus (John 11:16), but Jesus is not recorded giving him that name.`);

R(`He said, "Zacchaeus, make haste, and come down; for to day I must abide at thy house."`, `Luke 19:5`,
  `He was in Bethany, in the house of Simon the leper.`, `Matthew 26:6`,
  `He sat at meat in Levi's house, and many publicans and sinners sat also with him.`, `Mark 2:15`,
  `He lodged in the house of Nicodemus, a ruler of the Jews.`, `Never recorded. Nicodemus came to Jesus by night (John 3:1-2).`);

R(`He took a child, and set him in the midst of them.`, `Mark 9:36`,
  `He took the young children up in his arms, put his hands upon them, and blessed them.`, `Mark 10:16`,
  `He beheld the rich man who came running to him, and loved him.`, `Mark 10:21`,
  `He piped unto the children in the marketplace, and danced with them.`, `He only spoke of children piping in the markets (Matthew 11:16-17).`);

R(`He marvelled at the faith of a centurion.`, `Matthew 8:10`,
  `He marvelled because of the unbelief of his own country.`, `Mark 6:6`,
  `He looked round about on them with anger, being grieved for the hardness of their hearts.`, `Mark 3:5`,
  `He wept when he heard that John the Baptist was beheaded.`, `When he heard of it, he departed into a desert place apart (Matthew 14:13). No weeping is recorded.`);

R(`When they said of Lazarus, "Lord, come and see," he wept.`, `John 11:34-35`,
  `He beheld the city of Jerusalem, and wept over it.`, `Luke 19:41`,
  `He groaned in the spirit, and was troubled.`, `John 11:33`,
  `He rent his clothes when he heard the people speak blasphemy.`, `The high priest rent his clothes (Matthew 26:65). Jesus never did.`);

R(`He was transfigured, and his face did shine as the sun.`, `Matthew 17:2`,
  `He talked with Moses and Elias in an high mountain.`, `Matthew 17:3`,
  `He charged the disciples to tell the vision to no man, until he be risen from the dead.`, `Matthew 17:9`,
  `He made three tabernacles upon the mount; one for himself, one for Moses, and one for Elias.`, `Peter offered to make them (Matthew 17:4). They were never made.`);

R(`He sent two disciples to find a colt tied, whereon never man sat.`, `Mark 11:2`,
  `He sent Peter and John, saying, "Go and prepare us the passover."`, `Luke 22:8`,
  `He called unto him the twelve, and began to send them forth by two and two.`, `Mark 6:7`,
  `He sent Judas into the city to buy swords for the disciples.`, `Never recorded. He said, "He that hath no sword, let him sell his garment, and buy one" (Luke 22:36).`);

R(`He appointed other seventy also, and sent them two and two before his face.`, `Luke 10:1`,
  `He ordained twelve, that they should be with him.`, `Mark 3:14`,
  `He chose twelve of his disciples, whom also he named apostles.`, `Luke 6:13`,
  `He gave forth lots, and numbered Matthias with the eleven apostles.`, `The apostles did this after he ascended (Acts 1:26).`);

R(`He stretched forth his hand, and caught Peter when he began to sink.`, `Matthew 14:31`,
  `He said unto Peter, "Get thee behind me, Satan."`, `Matthew 16:23`,
  `He asked Peter three times, "Lovest thou me?"`, `John 21:15-17`,
  `He raised Peter up in the prison, and his chains fell off from his hands.`, `The angel of the Lord did this (Acts 12:7).`);

R(`When they would make him a king, he departed again into a mountain himself alone.`, `John 6:15`,
  `When they led him to the brow of the hill to cast him down, he passed through the midst of them.`, `Luke 4:29-30`,
  `When they took up stones to cast at him, he hid himself, and went out of the temple.`, `John 8:59`,
  `When they watched the gates to kill him, he was let down by the wall in a basket.`, `That was Saul, later called Paul (Acts 9:24-25).`);

R(`He said to a woman of Samaria, "Give me to drink."`, `John 4:7`,
  `He abode two days with the Samaritans.`, `John 4:40`,
  `He told the woman at the well, "Thou hast had five husbands."`, `John 4:18`,
  `He drew water out of Jacob's well, and watered the woman's flock.`, `Never recorded. Moses watered a flock at a well (Exodus 2:17).`);

R(`He healed the blind and the lame that came to him in the temple.`, `Matthew 21:14`,
  `He healed blind Bartimaeus, who sat by the highway side begging.`, `Mark 10:46-52`,
  `He healed one possessed with a devil, blind, and dumb, insomuch that he both spake and saw.`, `Matthew 12:22`,
  `He put his hands on Saul at Damascus, and there fell from his eyes as it had been scales.`, `Ananias did this (Acts 9:17-18).`);

R(`He healed a nobleman's son at Capernaum without going down to him.`, `John 4:46-53`,
  `He healed the daughter of a woman of Canaan, who was grievously vexed with a devil.`, `Matthew 15:22-28`,
  `He healed a centurion's servant, who lay at home sick of the palsy.`, `Matthew 8:5-13`,
  `He stretched himself upon a dead child three times, and the child revived.`, `Elijah did this, not Jesus (1 Kings 17:21-22).`);

R(`When a woman with an issue of blood touched his garment, he said, "Who touched my clothes?"`, `Mark 5:30`,
  `He put them all out, and took the father and the mother of the damsel in where she was lying.`, `Mark 5:40`,
  `He commanded that something should be given the damsel to eat.`, `Mark 5:43`,
  `He raised to life a young man named Eutychus, who fell down from the third loft.`, `Paul did this, not Jesus (Acts 20:9-12).`);

R(`He healed one sick of the palsy, which was let down through the roof.`, `Mark 2:3-12`,
  `He cast a devil out of a dumb man, and the dumb spake.`, `Matthew 9:32-33`,
  `He healed a child that was lunatick, and sore vexed.`, `Matthew 17:15-18`,
  `He healed a beggar named Lazarus, which was laid at a gate, full of sores.`, `The beggar Lazarus is in a parable (Luke 16:20). Jesus raised Lazarus of Bethany.`);

R(`He said to a fig tree, "Let no fruit grow on thee henceforward for ever," and it withered away.`, `Matthew 21:19`,
  `He filled Simon's net with a great multitude of fishes, so that the net brake.`, `Luke 5:6`,
  `He fed five thousand with five barley loaves, and two small fishes.`, `John 6:9-13`,
  `He called down manna from heaven to feed the multitude in the wilderness.`, `The people asked about manna (John 6:30-31), but he never sent any.`);

R(`He rode into Jerusalem sitting on an ass's colt.`, `John 12:14-15`,
  `He went out of the city into Bethany, and lodged there.`, `Matthew 21:17`,
  `It was winter, and he walked in the temple in Solomon's porch.`, `John 10:22-23`,
  `He went into the temple of the Lord to burn incense.`, `That was Zacharias, the father of John the Baptist (Luke 1:9).`);

R(`He said, "I am the bread of life."`, `John 6:35`,
  `He said, "I am the door of the sheep."`, `John 10:7`,
  `He said, "I am the true vine, and my Father is the husbandman."`, `John 15:1`,
  `He said, "I am the rose of Sharon, and the lily of the valleys."`, `This is from the Song of Solomon (2:1). Jesus never said it.`);

R(`He said, "I am the light of the world."`, `John 8:12`,
  `He said, "I am the good shepherd: the good shepherd giveth his life for the sheep."`, `John 10:11`,
  `He said, "I am the resurrection, and the life."`, `John 11:25`,
  `He said, "I am the voice of one crying in the wilderness."`, `John the Baptist said this (John 1:23).`);

R(`He said, "I am the way, the truth, and the life."`, `John 14:6`,
  `He said, "Before Abraham was, I am."`, `John 8:58`,
  `He said, "I am Alpha and Omega, the beginning and the end, the first and the last."`, `Revelation 22:13`,
  `He said, "I am the pillar of fire by night, and the cloud that goeth before thee."`, `Never said. It sounds like Exodus 13:21, but Jesus is not recorded saying it.`);

R(`He said, "Blessed are the meek: for they shall inherit the earth."`, `Matthew 5:5`,
  `He said, "Blessed are the merciful: for they shall obtain mercy."`, `Matthew 5:7`,
  `He said, "Blessed are the pure in heart: for they shall see God."`, `Matthew 5:8`,
  `He said, "Blessed are the patient: for they shall receive their reward."`, `This is not one of the beatitudes. It appears nowhere in Scripture.`);

R(`He said, "Blessed are the peacemakers: for they shall be called the children of God."`, `Matthew 5:9`,
  `He said, "Blessed are they that mourn: for they shall be comforted."`, `Matthew 5:4`,
  `He said, "Blessed are they that have not seen, and yet have believed."`, `John 20:29`,
  `He said, "Blessed is the man that walketh not in the counsel of the ungodly."`, `This is Psalm 1:1. Jesus is not recorded saying it.`);

R(`He said, "Blessed are ye that weep now: for ye shall laugh."`, `Luke 6:21`,
  `He said, "Blessed are they that hear the word of God, and keep it."`, `Luke 11:28`,
  `He said, "It is more blessed to give than to receive."`, `Acts 20:35`,
  `He said, "Blessed is he that considereth the poor."`, `David wrote this (Psalm 41:1).`);

R(`He said, "Ye are the salt of the earth."`, `Matthew 5:13`,
  `He said, "Ye are the light of the world. A city that is set on an hill cannot be hid."`, `Matthew 5:14`,
  `He said, "Let your light so shine before men, that they may see your good works."`, `Matthew 5:16`,
  `He said, "Ye are the temple of God."`, `Paul wrote this (1 Corinthians 3:16).`);

R(`He said, "Whosoever shall smite thee on thy right cheek, turn to him the other also."`, `Matthew 5:39`,
  `He said, "Whosoever shall compel thee to go a mile, go with him twain."`, `Matthew 5:41`,
  `He said, "Love your enemies, bless them that curse you."`, `Matthew 5:44`,
  `He said, "If thine enemy be hungry, give him bread to eat."`, `Solomon wrote this (Proverbs 25:21), and Paul quoted it (Romans 12:20).`);

R(`He said, "Lay not up for yourselves treasures upon earth, where moth and rust doth corrupt."`, `Matthew 6:19`,
  `He said, "Ye cannot serve God and mammon."`, `Matthew 6:24`,
  `He said, "Where your treasure is, there will your heart be also."`, `Matthew 6:21`,
  `He said, "The love of money is the root of all evil."`, `Paul wrote this (1 Timothy 6:10).`);

R(`He said, "Consider the lilies of the field, how they grow; they toil not, neither do they spin."`, `Matthew 6:28`,
  `He said, "Behold the fowls of the air: for they sow not, neither do they reap."`, `Matthew 6:26`,
  `He said, "Sufficient unto the day is the evil thereof."`, `Matthew 6:34`,
  `He said, "Go to the ant, thou sluggard; consider her ways, and be wise."`, `Solomon wrote this (Proverbs 6:6).`);

R(`He said, "Judge not, that ye be not judged."`, `Matthew 7:1`,
  `He said, "Neither cast ye your pearls before swine."`, `Matthew 7:6`,
  `He said, "Ask, and it shall be given you; seek, and ye shall find."`, `Matthew 7:7`,
  `He said, "God helpeth them that help themselves."`, `This saying is not in the Bible at all.`);

R(`He said, "Strait is the gate, and narrow is the way, which leadeth unto life."`, `Matthew 7:14`,
  `He said, "Beware of false prophets, which come to you in sheep's clothing."`, `Matthew 7:15`,
  `He said, "By their fruits ye shall know them."`, `Matthew 7:20`,
  `He said, "Pride goeth before destruction, and an haughty spirit before a fall."`, `Solomon wrote this (Proverbs 16:18).`);

R(`He said, "I will liken him unto a wise man, which built his house upon a rock."`, `Matthew 7:24`,
  `He said, "When thou doest alms, let not thy left hand know what thy right hand doeth."`, `Matthew 6:3`,
  `He said, "When thou prayest, enter into thy closet."`, `Matthew 6:6`,
  `He said, "Cleanliness is next unto godliness."`, `This saying is not in the Bible at all.`);
