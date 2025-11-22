from typing import Dict
from .models import Character, Relationship

# Seed dataset (can be replaced by DB later)
CHARACTERS: Dict[str, Character] = {}

def seed() -> None:
    if CHARACTERS:  # already seeded
        return

    leia = Character(
        name="Leia Organa",
        gender="Female",
        homeworld="Alderaan",
        birth_year="19 BBY",
        films=["Star Wars", "Empire Strikes Back", "Return of the Jedi"],
        summary=(
            "Leia Organa is one of the most iconic figures in the Star Wars saga. Born as Leia Amidala "
            "Skywalker, she was adopted by Bail and Breha Organa, the royal family of Alderaan. She grew "
            "up knowing she would serve others, whether as a princess, senator, or rebel leader—becoming a key leader of the Rebel Alliance."
        ),
        biography=(
            "Leia combines courage, diplomacy, and compassion with sharp political instincts. She stood "
            "as a symbol of resistance against tyranny, inspiring generations of rebels and freedom "
            "fighters across the galaxy. Leia deeply loyal to her allies, but unafraid to challenge them when needed. "
            "Naturally strong in the Force, though she focused more on leadership than training as a Jedi."
        ),
        core_traits=[
            "Intelligent and persuasive with strong diplomatic skills",
            "Brave and decisive in moments of crisis",
            "Deeply loyal to her allies, but unafraid to challenge them when needed",
            "Naturally strong in the Force, though she focused more on leadership than training as a Jedi",
        ],
        key_moments=[
            "Battle of Yavin: Leia played a pivotal role in transmitting the Death Star plans, leading to the station's destruction",
            "Escape from Jabba's Palace: Disguised as a bounty hunter, she infiltrated Jabba's court and ultimately killed Jabba to aid her own escape",
            "Battle of Endor: She led the ground assault that ensured the destruction of the second Death Star",
            "Founding of the New Republic: After the fall of the Empire, Leia served as a senator and later founded the Resistance to oppose the rise of the First Order",
        ],
        relationships=[
            Relationship(name="Luke Skywalker", description="Her twin brother, with whom she shared a deep bond through the Force"),
            Relationship(name="Han Solo", description="Her partner and eventual husband, with whom she had a son, Ben Solo, later known as Kylo Ren"),
            Relationship(name="Bail Organa", description="Her adoptive father who shaped her sense of duty and justice"),
        ],
        additional_desc=[
            (
                "Leia's influence went far beyond the battlefield. She became a unifying figure for a fractured "
                "galaxy, embodying both the strength of a warrior and the wisdom of a stateswoman. Her "
                "speeches and actions consistently reflect others to the cause of freedom."
            ),
            (
                "Even as she aged, Leia remained central to galactic affairs. In The Force Awakens, she led the "
                "Resistance in their fight against the First Order. In The Last Jedi, she demonstrated resilience "
                "and determination, guiding younger leaders like Poe Dameron. Finally, in The Rise of Skywalker, her legacy endured as she trained Rey and continued to inspire hope even after her passing."
            ),
            (
                "Her story is a testament to resilience, leadership, and the enduring power of hope. Across "
                "every era of conflict, Leia Organa proved that true strength comes not only from the Force, "
                "but also from conviction and compassion."
            ),
        ],
        featured=True,
        image="light",
    )

    lando = Character(
        name="Lando Calrissian",
        gender="Male",
        homeworld="Socorro",
        birth_year="31 BBY",
        films=["Empire Strikes Back", "Return of the Jedi"],
        summary=(
            "Lando Calrissian is a smooth-talking entrepreneur, former owner of Cloud City, "
            "and later a general in the Rebel Alliance. His charm and strategic mind made him both "
            "a successful businessman and a pivotal figure in the fight against the Empire."
        ),
        biography=(
            "Born on Socorro, Lando became a professional gambler and smuggler at a young age. He won Cloud City "
            "from Baron Administrator Ecclessis Figg in a high-stakes sabacc game, becoming the youngest Baron Administrator "
            "in the city's history. His entrepreneurial spirit and charismatic personality made him a natural leader. "
            "Though forced to betray Han Solo to save his people, he ultimately redeemed himself by joining the Rebellion."
        ),
        core_traits=[
            "Charming and persuasive with natural leadership abilities",
            "Strategic thinker who excels at calculated risks",
            "Resourceful and adaptable in difficult situations",
            "Loyal to his friends despite past mistakes"
        ],
        key_moments=[
            "Winning Cloud City in a sabacc game, becoming the youngest Baron Administrator in its history",
            "Cloud City betrayal and redemption: Forced to betray Han Solo but ultimately helped his friends escape",
            "Leading the attack on the second Death Star as a general in the Rebel Alliance",
            "Helping to rescue Han Solo from Jabba's Palace on Tatooine"
        ],
        relationships=[
            Relationship(name="Han Solo", description="Long-time friend and rival, former smuggling partner"),
            Relationship(name="Chewbacca", description="Ally and friend who helped rescue Han from carbonite"),
            Relationship(name="Luke Skywalker", description="Fellow Rebel Alliance member and trusted ally")
        ],
        additional_desc=[
            (
                "Lando's time as administrator of Cloud City demonstrated his ability to balance competing interests "
                "and maintain neutrality in a galaxy torn by war. He worked tirelessly to protect his people and "
                "maintain the city's independence, making difficult decisions to ensure their survival."
            ),
            (
                "After joining the Rebellion, Lando proved himself to be more than just a smooth-talking gambler. "
                "His tactical brilliance and courage in battle earned him the rank of General, and he played a "
                "crucial role in several key victories against the Empire, including the decisive Battle of Endor."
            ),
            (
                "Lando's journey from self-interested entrepreneur to selfless hero exemplifies the transformative "
                "power of friendship and moral conviction. His character arc shows how even those who start with "
                "questionable motives can become true heroes when they choose to fight for what's right."
            )
        ],
        featured=True,
        image="dark",
    )

    vader = Character(
        name="Darth Vader",
        gender="Male",
        homeworld="Tatooine",
        birth_year="41.9 BBY",
        films=["Star Wars", "Empire Strikes Back", "Return of the Jedi"],
        summary=(
            "Once a heroic Jedi Knight named Anakin Skywalker, Darth Vader became one of the most "
            "feared Sith Lords in galactic history. His fall to the dark side and eventual redemption "
            "through his son Luke represents one of the most compelling character arcs in the Star Wars saga."
        ),
        biography=(
            "Born into slavery on Tatooine, Anakin Skywalker showed incredible Force sensitivity and was believed "
            "to be the Chosen One who would bring balance to the Force. Trained by Obi-Wan Kenobi, he became a "
            "powerful Jedi Knight during the Clone Wars. However, fear of loss and manipulation by Emperor Palpatine "
            "led to his fall to the dark side, where he became the Emperor's enforcer, Darth Vader."
        ),
        core_traits=[
            "Intensely passionate with deep emotional connections",
            "Incredibly powerful in the Force with exceptional lightsaber skills",
            "Internally conflicted between light and dark impulses",
            "Ruthlessly efficient as an Imperial enforcer"
        ],
        key_moments=[
            "Order 66: Leading the assault on the Jedi Temple and helping to purge the Jedi Order",
            "Duel with Obi-Wan on Mustafar: His defeat and transformation into the cyborg Darth Vader",
            "Revelation to Luke on Cloud City: 'I am your father' - one of cinema's most shocking moments",
            "Final sacrifice to save Luke: His redemption by destroying Emperor Palpatine at the cost of his own life"
        ],
        relationships=[
            Relationship(name="Luke Skywalker", description="His son, whose love and faith ultimately led to Vader's redemption"),
            Relationship(name="Emperor Palpatine", description="His Sith Master who manipulated his fall and controlled him for decades"),
            Relationship(name="Padmé Amidala", description="His secret wife whose death was the catalyst for his turn to the dark side")
        ],
        additional_desc=[
            (
                "As Darth Vader, he became the Emperor's most trusted enforcer, striking fear into the hearts of "
                "Rebels and Imperial officers alike. His mastery of the dark side made him nearly unstoppable in "
                "combat, and his tactical genius helped the Empire maintain control over the galaxy for decades."
            ),
            (
                "Despite his fearsome reputation, Vader remained internally conflicted throughout his time as a Sith. "
                "The good man he once was never truly died, lying dormant beneath layers of pain, anger, and regret. "
                "This internal struggle became more pronounced when he learned of Luke's existence and training as a Jedi."
            ),
            (
                "Vader's redemption came not through defeat, but through love and sacrifice. When faced with the choice "
                "between his Master and his son, he chose love over power, fulfilling his destiny as the Chosen One "
                "by destroying the Sith and bringing balance to the Force, even at the cost of his own life."
            )
        ],
        featured=True,
        image="dark",
    )

    luke = Character(
        name="Luke Skywalker",
        gender="Male",
        homeworld="Tatooine",
        birth_year="19 BBY",
        films=["Star Wars", "Empire Strikes Back", "Return of the Jedi"],
        summary="Farm boy who became a legendary Jedi Knight.",
        biography=(
            "Luke Skywalker was raised on Tatooine by his aunt and uncle, unaware of his heritage as the son of Anakin Skywalker. "
            "His journey from moisture farmer to Jedi Knight helped bring balance to the Force and redeem his father."),
        core_traits=[
            "Idealistic and hopeful",
            "Strong connection to the Force",
            "Compassionate and believes in redemption",
            "Brave and determined",
        ],
        key_moments=[
            "Destroying the first Death Star",
            "Training with Yoda on Dagobah",
            "Confronting Darth Vader and the Emperor",
            "Redeeming his father Anakin Skywalker",
        ],
        relationships=[
            Relationship(name="Leia Organa", description="Twin sister and fellow Force-sensitive"),
            Relationship(name="Darth Vader", description="Father whom he redeems from the dark side"),
            Relationship(name="Obi-Wan Kenobi", description="First Jedi Master and mentor"),
        ],
        featured=False,
        image="light",
    )

    han = Character(
        name="Han Solo",
        gender="Male",
        homeworld="Corellia",
        birth_year="29 BBY",
        films=["Star Wars", "Empire Strikes Back", "Return of the Jedi"],
        summary="Smuggler with a heart of gold who became a Rebel hero.",
        biography=(
            "Han Solo started as a cynical smuggler flying the Millennium Falcon with his co-pilot Chewbacca. "
            "His involvement with the Rebellion transformed him into a selfless hero and general."),
        core_traits=[
            "Quick-witted and sarcastic",
            "Excellent pilot and marksman",
            "Loyal to friends despite tough exterior",
            "Street-smart and resourceful",
        ],
        key_moments=[
            "Rescuing Princess Leia from the Death Star",
            "Frozen in carbonite by Jabba the Hutt",
            "Destroying the Death Star's shield generator on Endor",
            "Becoming a general in the Rebel Alliance",
        ],
        relationships=[
            Relationship(name="Leia Organa", description="Love interest and eventual wife"),
            Relationship(name="Chewbacca", description="Loyal co-pilot and best friend"),
            Relationship(name="Lando Calrissian", description="Old friend and sometimes rival"),
        ],
        featured=False,
        image="light",
    )

    yoda = Character(
        name="Yoda",
        gender="Male",
        homeworld="Unknown",
        birth_year="896 BBY",
        films=["Empire Strikes Back", "Return of the Jedi", "The Phantom Menace"],
        summary="Legendary Jedi Master, wise and powerful.",
        biography=(
            "Yoda was one of the most powerful and wise Jedi Masters in galactic history. "
            "For over 800 years, he trained Jedi and served on the Jedi Council, becoming Grand Master."),
        core_traits=[
            "Deeply wise and patient",
            "Exceptionally strong in the Force",
            "Master teacher and mentor",
            "Humble despite his power",
        ],
        key_moments=[
            "Training countless Jedi over 800 years",
            "Surviving Order 66 and going into exile",
            "Training Luke Skywalker on Dagobah",
            "Becoming one with the Force",
        ],
        relationships=[
            Relationship(name="Luke Skywalker", description="Final Padawan and student"),
            Relationship(name="Obi-Wan Kenobi", description="Fellow Jedi Master and friend"),
        ],
        featured=False,
        image="dark",
    )

    obiwan = Character(
        name="Obi-Wan Kenobi",
        gender="Male",
        homeworld="Stewjon",
        birth_year="57 BBY",
        films=["Star Wars", "Empire Strikes Back", "Return of the Jedi"],
        summary="Noble Jedi Master and guardian of hope.",
        biography=(
            "Obi-Wan Kenobi was a legendary Jedi Master who trained Anakin Skywalker and later watched over Luke. "
            "His wisdom, dedication, and sacrifice were instrumental in the ultimate defeat of the Empire."),
        core_traits=[
            "Diplomatic and thoughtful",
            "Master of defensive lightsaber combat",
            "Patient and wise mentor",
            "Devoted to the Jedi Order",
        ],
        key_moments=[
            "Training Anakin Skywalker",
            "Duel with Darth Vader on Mustafar",
            "Watching over Luke on Tatooine",
            "Sacrificing himself to Darth Vader",
        ],
        relationships=[
            Relationship(name="Anakin Skywalker", description="Former Padawan who became Darth Vader"),
            Relationship(name="Luke Skywalker", description="Student and hope for the galaxy"),
            Relationship(name="Yoda", description="Fellow Jedi Master and friend"),
        ],
        featured=False,
        image="light",
    )

    for c in [leia, lando, vader, luke, han, yoda, obiwan]:
        CHARACTERS[c.id] = c

seed()  # auto-seed on import
