export const relationships=['Close Friend','Friend','Classmate','Senior','Junior','Family Member','Mentor','Other'];
export const sections=[
  {title:'About you',intro:'A little context helps Khushi understand the perspective behind your words.',fields:[
    {name:'fullName',label:'Your full name',placeholder:'What should Khushi call you?',maxLength:100},
    {name:'mobileNumber',label:'Your mobile number',type:'tel',placeholder:'e.g., +91 98765 43210',maxLength:20},
    {name:'email',label:'Your email address',type:'email',placeholder:'e.g., you@example.com',maxLength:150},
    {name:'profession',label:'Your profession / occupation',placeholder:'Student, designer, teacher...',maxLength:100},
    {name:'relationship',label:'How do you know Khushi?',placeholder:'e.g., Close friend, classmate, colleague, family member...',maxLength:100}
  ]},
  {title:'Understanding her personality',intro:'Start with the qualities and moments that make her who she is.',fields:[
    {name:'positiveQualities',label:'Describe Khushi in your own words. What are her five strongest qualities, and what makes these qualities special?',placeholder:'Think of five qualities and what you have seen in her...',textarea:true},
    {name:'mostAdmiredQuality',label:'What do you admire most about Khushi? Share a real example or experience.',placeholder:'A moment that has stayed with you...',textarea:true},
    {name:'uniqueTraits',label:'What makes Khushi different from other people? What is unique about her personality?',placeholder:'The little things that feel uniquely hers...',textarea:true}
  ]},
  {title:'Honest feedback & self-awareness',intro:'Be candid and kind. The most helpful feedback is specific and grounded in care.',fields:[
    {name:'weaknesses',label:'What are the three most important weaknesses, habits or behavioural patterns Khushi should work on? Explain why.',placeholder:'Share three patterns and their impact...',textarea:true},
    {name:'negativeBehaviours',label:'Is there anything Khushi does unknowingly that may hurt, disappoint or negatively affect people around her?',placeholder:'If something comes to mind, describe it gently...',textarea:true,optional:true},
    {name:'uncomfortableTruth',label:'What is one uncomfortable truth about herself that you think Khushi needs to understand?',placeholder:'Only share what you feel comfortable sharing...',textarea:true,optional:true}
  ]},
  {title:'Personal growth & future',intro:'End with possibility, encouragement, and the message you most want her to hear.',fields:[
    {name:'untappedPotential',label:'What do you think is Khushi’s biggest untapped potential?',placeholder:'What could she become with the right opportunity?',textarea:true},
    {name:'personalAdvice',label:'If you could give Khushi three pieces of advice for becoming a better person, what would they be?',placeholder:'Three things you hope she carries forward...',textarea:true},
    {name:'finalMessage',label:'If Khushi reads only one answer from your entire response, what is the one thing you genuinely want her to understand about herself?',placeholder:'The one message that matters most...',textarea:true}
  ]}
];
export const allFields=sections.flatMap(section=>section.fields);
