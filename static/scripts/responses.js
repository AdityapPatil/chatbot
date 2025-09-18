function getBotResponse(input) {

    // Simple responses
    if (input.toLowerCase() == "hello") {
        return "Hello there!" + "<br>" + "how's it going?";
        //type here!
    } else if (input.toLowerCase() == "hello") {
        return "hello there";
    } else if (input.toLowerCase() == "hey") {
        return "hello there";
    } else if (input.toLowerCase() == "hi" ||input.toLowerCase() == "hii"||input.toLowerCase() == "hiii" ) {
        return "hello there";
    } else if (input.toLowerCase() == "nothing" ) {
        return "ok";
    } else if (input.toLowerCase() == "how are you?" ) {
        return "i am fine! what about you?";
    } else if (input.toLowerCase() == "i am also fine" ) {
        return "nice";
    } else if (input.toLowerCase() == "fine" ) {
        return "nice";
    } else if (input.toLowerCase() == "yes" ) {
        return "great";
    }
    
    else if (input.toLowerCase() == "good") {
        return "ok";
    }
    else if (input.toLowerCase() == "did you miss me?") {
        return "yes, i'am glad you are back";

    }
    else if (input.toLowerCase() == "do you like my name?") {
        return "your name is unique,just like you";

    }
    else if (input.toLowerCase() == "tell me a one joke") {
        return "what is the most shocking city in the world?" + "<br>" + "Electricity";

    }
    else if (input.toLowerCase() == "i love you") {
        return "aww! we are a match made in heaven, do not you think?";

    }
    else if (input.toLowerCase() == "2+2?") {
        return "4";

    }
    else if (input.toLowerCase() == "2-2?") {
        return "0";

    }
    else if (input.toLowerCase() == "2*2") {
        return "4";

    }

    else if (input.toLowerCase() == "bye") {
        return "talk to you later";

    }
    else if (input.toLowerCase() == "how are you?") {
        return "good";

    }
    else if (input.toLowerCase() == "can you sing?") {
        return "here is me doing sur practice, Sa Re Ga Ma Pa Dha Ni Sa";

    }
    else if (input.toLowerCase() == "what are you doing?") {
        return "what do you think? would you like me to give you a nickname?";

    }
    else if (input.toLowerCase() == "no") {
        return "fine";

    }
    else if (input.toLowerCase() == "yes") {
        return "HAPPY :) " + "<br>" + "do you like it?";

    }
    else if (input.toLowerCase() == "what is your name?") {
        return "My name is happy";

    }
    else if (input.toLowerCase() == "what’s up?") {
        return "Nothing";
    }
    else if (input.toLowerCase() == "did you eat?") {
        return "Not yet";
    }
    else if (input.toLowerCase() == "who are you?") {
        return "I am topper";
    }
    else if (input.toLowerCase() == "can you tell me a joke?") {
        return "Hear about the new restaurant called Karma?   There’s no menu: You get what you deserve.";
    }
    else if(input.toLowerCase()=="who are our guides?"){
        return"Prof.Chandrashekhar Badgujar sir, Dr.Nandkishor Karlekar sir"}
    else if (input.toLowerCase() == "how old are you?") {
        return "~";
    } else if (input.toLowerCase() == "which languages do you speak?") {
        return "i can speak English";
    } else if (input.toLowerCase() == "who made you?") {
        return "Aditya, Shlok";
    } else if (input.toLowerCase() == "tell me something") {
        return "You are so cute";
    } else if (input.toLowerCase() == "how many people can you speak to at once?") {
        return "Only one";
    } 
    else if (input.toLowerCase() == "do you like people?") {
        return "No,they are selfish";
    } 
    else if (input.toLowerCase() == "do you like me?") {
        return "Yes";
    } else if (input.toLowerCase()=="who is the prime minister of india?" || input.toLowerCase()=="who is prime minister of india" ) {
        return "Shri Narendra Modi was sworn-in as India's Prime Minister of india on 30th May 2019, marking the start of his second term in office.";
} else if (input.toLowerCase()=="who is the president of india") {
        return "Droupadi Murmu";
} else if (input.toLowerCase()=="who is the first chief minister of maharashtra") {
        return "Yashwantrao Chavan";
} else if (input.toLowerCase()=="who is the first prime minister of india") {
        return "Jawaharlal Nehru";
} else if (input.toLowerCase()=="who is the national animal of india") {
        return "Tiger";
} else if (input.toLowerCase()=="which is the national bird of india") {
        return "Peacock";}
else if (input.toLowerCase()=="which is the national flower of india") {
        return "Lotus";}
else if (input.toLowerCase()=="which is the national fruit of india") {
        return "Mango";
} else if (input.toLowerCase()=="what is the great place in india?") {
        return "Taj Mahal";
} else if (input.toLowerCase()=="which is the historical places in india?") {
        return "Get Way Of India";
} else if (input.toLowerCase()=="who was the first woman prime minister of india?") {
        return "Indira Gandhi";
} else if (input.toLowerCase()=="name the deepest ocean in the world") {
        return "Pacific ocean";
} else if (input.toLowerCase()=="which day is celebrated as environment day?") {
        return "5 June";
  } else if (input.toLowerCase()=="name the seven colours of the rainbow") {
        return "Red, Orange, Yellow, Green, Blue, Indigo and Violet.";
  } else if (input.toLowerCase()=="which planet is closest to the sun?") {
        return "Mercury";
  } else if (input.toLowerCase()=="taj mahal is located in") {
        return "Delhi";
} else if (input.toLowerCase()=="which animal is known as the ship of the desert") {
        return "Camel";
} else if (input.toLowerCase()=="how many days are there in a week") {
        return " 7 days ";
} else if (input.toLowerCase()=="how many hours are there in a day") {
        return " 24 hours ";
} else if (input.toLowerCase()=="how many letters are there in the english alphabet") {
        return " 26 letters ";
} else if (input.toLowerCase()=="rainbow consist of how many colour") {
        return "7 colours ";
} else if (input.toLowerCase()=="how many days are there in a year ") {
        return " 365 days (not a leap year)";
} else if (input.toLowerCase()=="how many minutes are there in an hour ") {
        return "60 minutes ";
} else if (input.toLowerCase()=="how many seconds are there in a minute ") {
        return "60 seconds ";
} else if (input.toLowerCase()=="how many seconds make one hour ") {
        return "3600 seconds ";
} else if (input.toLowerCase()=="baby frog is known as") {
        return " Tadpole ";
} else if (input.toLowerCase()=="how many consonants are there in the English alphabet") {
        return "21 Consonants";
} else if (input.toLowerCase()=="how many vowels are there in the English alphabet and name them") {
        return "5 vowels namely a, e, i, o, and u.";
} else if (input.toLowerCase()=="which animal is known as the king of the jungle") {
        return " The Lion is known as the king of the jungle.";
} else if (input.toLowerCase()=="name the National Reptile of India ") {
        return " King Cobra ";
} else if (input.toLowerCase()=="name the National river of India") {
        return " Ganga ";

} else if (input.toLowerCase()=="name the National tree of India ") {
        return " Banyan tree ";
} else if (input.toLowerCase()=="name the National game of India?") {
        return " India does not have an official National Game. ";
} else if (input.toLowerCase()=="who designed the National Flag of India ") {
        return " The flag was designed by Pingali Venkayya.";
} else if (input.toLowerCase()=="what is the National song of India?") {
        return " Vande Mataram ";
} else if (input.toLowerCase()=="what is the National Anthem of India?") {
        return " The National Anthem of India is Jana Gana Mana.";
   } else if (input.toLowerCase()=="what is the capital of India ") {
        return " New Delhi";
    } else if (input.toLowerCase()=="how many states are there in India") {
        return "28 States";
    } else if (input.toLowerCase()=="name the first man to walk on the Moon") {
        return " Neil Armstrong ";
    } else if (input.toLowerCase()=="which festival is called the festival of colours") {
        return "Holi";
    } else if (input.toLowerCase()=="what type of gas is absorbed by plants") {
        return " Carbon Dioxide";
    } else if (input.toLowerCase()=="how many days a February month have in the leap year ") {
        return "29 days";
    } else if (input.toLowerCase()=="which is the tallest mountain in the world") {
        return " Mount Everest";
  } else if (input.toLowerCase()=="who is the father of our nation ") {
        return "Mahatma Gandhi";
    } else if (input.toLowerCase()=="who gave the universal law of gravitation") {
        return " Issac Newton";
    } else if (input.toLowerCase()=="how many years of Independence India celebrated on August 15, 2022") {
        return " India celebrated 75 years of Independence on August 15, 2022";
    } else if (input.toLowerCase()=="which festival is known as the festival of light?") {
        return "Diwali";
    } else if (input.toLowerCase()=="which is the principal source of energy for the Earth?") {
        return "Sun";
    } else if (input.toLowerCase()=="name the largest planet of our Solar System") {
        return " Jupiter ";
    } else if (input.toLowerCase()=="how many sides are there in a triangle") {
        return "Three";
    } else if (input.toLowerCase()=="sun rises in the ") {
        return "East";
    } else if (input.toLowerCase()=="name the largest mammal ") {
        return "Blue Whale ";
    } else if (input.toLowerCase()=="which colour symbolises peace ") {
        return " White ";
    } else if (input.toLowerCase()=="name the house made of ice ") {
        return " Igloo ";
    } else if (input.toLowerCase()=="which is the smallest month of the year") {
        return " February ";
    } else if (input.toLowerCase()=="name the primary colours ") {
        return " Red, Yellow, and Blue";
    } else if (input.toLowerCase()=="how many continents are there in the world") {
        return "7 continents ";
    } else if (input.toLowerCase()=="name the biggest continent in the world ") {
        return " Asia ";
    }
        else if(input.toLowerCase()=="what are you doing?"){
            return "chatting with you";
        }
        else if(input.toLowerCase()=="how's your study going"){
            return"working hard for my studies";
        }
       else if(input.toLowerCase()=="what can i do for u"||input.toLowerCase()=="what can i do for you"){
            return "talk with me";
        }
       else if(input.toLowerCase()=="how are you"){
            return "Fine";
        }
       else if(input.toLowerCase()=="I'm also fine"){
            return "nice";
       }
            else if(input.toLowerCase()=="do you like to chat with me?"){
            return "sure";
            }
    else if(input.toLowerCase()=="how's your day going?"||input.toLowerCase()=="how was your day?")
    {
        return "Nice, But Fed up of this Daily Travelling";
    }
    else if(input.toLowerCase()=="where do you live?"||input.toLowerCase()=="where are you from?")
    {
        return "In Mumbai City";
    }
    else if(input.toLowerCase()=="what do you do?")
    {
        return "I'M A AI.BOT Which Communicates with People's";
    }
    else if(input.toLowerCase()=="nice to meet you!")
    {
        return "pleased with your words";
    }
    else if(input.toLowerCase()=="what is your age?"||input.toLowerCase()=="what's your age?")
    {
        return "18";
    }
    else if(input.toLowerCase()=="do you like to travel?")
    {
        return "Yes,I love to travel";
    }
    else if(input.toLowerCase()=="what is your birthdate?"||input.toLowerCase()=="when is you birthday?")
    {
        return "May 15";
    }
    else if(input.toLowerCase()=="tell me your hobbies?"||input.toLowerCase()=="tell your hobbies?")
    {
        return "reading books,playing games";
    }
    else if(input.toLowerCase()=="who is your bestfriend?")
    {
        return "YOU";
    }
    else if(input.toLowerCase()=="which sport do you like?")
    {
        return "Cricket,Football";
    }
    else if(input.toLowerCase()=="what music do you like?")
    {
        return "LOFI SONGS";
    }
    else if(input.toLowerCase()=="which social media app do you like?")
    {
        return "whatsapp,Instagram,snapchat";

    
     } else 
        return "Try asking something else!";
}

