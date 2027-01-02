import type { Task } from "../../types/learning.ts";

// Compare the conversation with the written source. Each retry asks about a different consequence.
type Decision = [question: string, answer: string, distractor: string, reason: string];
const decisions: Record<string, [Decision, Decision]> = {
    "follow-up-on-a-story": [
        ["Whom should you ask about the guest’s daily practice?", "The teacher the guest met.", "A classmate from home.", "The account names a teacher who practiced with the guest."],
        ["Which detail is still missing?", "How the practice helped.", "Who practiced with the guest.", "The guest identified the teacher but left the outcome open."],
    ],
    "report-a-viewpoint": [
        ["What can you announce as confirmed?", "The class time.", "The weekend arrangements.", "The school confirmed the class time. Weekend arrangements remain open."],
        ["How should you describe the weekend plan?", "Awaiting confirmation.", "Approved by the school.", "The school explicitly says it has yet to confirm the plan."],
    ],
    "introduce-the-guest": [
        ["What belongs in the guest’s current biography?", "She works at the school.", "She has already met all the new students.", "The work is current. Meeting students is a hope."],
        ["Which goal can you put in the event description?", "She hopes to meet new students.", "She plans to leave the school.", "Her stated goal concerns meeting people."],
    ],
    "ask-for-clarification": [
        ["Who can verify the number?", "Ms Li, who handles contact.", "Any person listed in the group.", "The second source assigns contact duties to Ms Li."],
        ["What should you still ask her?", "Which number is correct.", "Whether anyone is responsible for contact.", "Responsibility is settled. The number is tentative."],
    ],
    "correct-a-misunderstanding": [
        ["Which hour belongs in your correction?", "Four.", "Three.", "The school confirms the new four o’clock start."],
        ["What should the revised notice explain?", "The original time changed.", "The event was canceled.", "The notice changes the start time and keeps the event."],
    ],
    "adjust-the-tone": [
        ["What can you add to the group message?", "Ms Li will wait at the entrance.", "Ms Li will be inside the classroom.", "The second source specifies the entrance."],
        ["Which opening fits a formal notice?", "Please arrive at school at four.", "See you at school at four!", "The direct instruction fits a formal audience."],
    ],
    "compare-viewpoints": [
        ["What concern should you discuss with the child?", "Who can spend time with the cat.", "Which cat the child prefers.", "The family’s concern is time. The child already likes the cat."],
        ["Which point supports adopting this cat?", "The child likes it.", "Everyone has time to care for it.", "The child’s preference is clear, while the time commitment remains uncertain."],
    ],
    "discuss-consequences": [
        ["What is still uncertain?", "Who will help on weekdays.", "Whether anyone is home on weekends.", "Weekend availability leaves weekdays open."],
        ["What can you reasonably plan?", "Share weekend care.", "Assume daily care is covered.", "Someone is available on weekends."],
    ],
    "make-a-recommendation": [
        ["What trade-off should you explain?", "More free time later, but the cat may be adopted.", "Less time later and a guaranteed adoption.", "The friend expects a lighter workload and worries about losing the opportunity."],
        ["What should you check before waiting?", "Whether the cat can be held.", "Whether the friend likes cats.", "A reservation could resolve the timing concern."],
    ],
    "compare-schedules": [
        ["Can the group use the classroom at three?", "Only if the teacher arrives early.", "Yes, because everyone is free.", "The teacher is required and arrives at four."],
        ["What detail would change the decision?", "An earlier arrival by the teacher.", "Everyone being free at three.", "The group already has time at three. Access depends on the teacher."],
    ],
    "negotiate-a-change": [
        ["Which alternative avoids both conflicts?", "Meet at a different place at three.", "Use the classroom at three.", "The room is closed then. A different location avoids the clash with class."],
        ["Why check before moving to tomorrow afternoon?", "There is a class then too.", "The classroom is already reserved.", "The second source reports a class tomorrow afternoon."],
    ],
    "confirm-responsibilities": [
        ["What is still tentative?", "The time.", "The venue.", "A room is booked. The start time is provisional."],
        ["What does the organizer need to confirm first?", "The start time.", "Whether a room exists.", "The location is settled, so verify the time before sending the update."],
    ],
    "clarify-a-substitution": [
        ["What should you tell the group about coffee?", "It takes half an hour and costs two yuan more per cup.", "It is available immediately at the same price.", "The café gives the delay and the quote gives the surcharge."],
        ["How much extra would five cups cost?", "Ten yuan.", "Two yuan.", "Five cups at two yuan extra each add ten yuan."],
    ],
    "weigh-tradeoffs": [
        ["What can arrive within twenty minutes?", "Water.", "Coffee.", "The wait for coffee is half an hour. Water is available now."],
        ["Why does the deadline matter?", "Coffee would take ten minutes too long.", "Water requires an extra half hour.", "Thirty minutes exceeds the available twenty."],
    ],
    "resolve-a-disagreement": [
        ["What should the buyer confirm?", "Five waters for twenty-five yuan.", "Four waters for twenty-five yuan.", "The seller corrected the quantity to five and quoted the total."],
        ["How much is each glass?", "Five yuan.", "Twenty-five yuan.", "Divide the total by five glasses."],
    ],
    "interpret-the-terms": [
        ["Who pays shipping when the store sends the wrong item?", "The store.", "The customer.", "The policy assigns the cost to the seller for incorrect deliveries."],
        ["Which purchase is excluded from ordinary returns?", "A custom item.", "Every item delivered within seven days.", "The exclusion applies to customized goods."],
    ],
    "ask-for-a-remedy": [
        ["What evidence should you send next?", "A photo of the order.", "A new price quote.", "The store asks for the order photo. The delivery photo shows the cups."],
        ["What does the comparison establish?", "The items delivered differ from the order.", "The order included two cups.", "The order lists books, while the photo shows cups."],
    ],
    "respond-to-a-counteroffer": [
        ["What can ship today?", "One book.", "Both books.", "The updated stock notice limits immediate shipping to one."],
        ["What should you negotiate?", "When the other book will arrive.", "Whether a refund was offered.", "The refund is known. The second book’s delivery needs agreement."],
    ],
    "assess-the-information": [
        ["Can you promise a three o’clock restart?", "Give three as an estimate.", "Publish three as confirmed.", "The official notice omits a restart time."],
        ["What needs checking before departure?", "The confirmed reopening time.", "Whether the report mentioned a time.", "A report gives an estimate. The station needs to confirm it."],
    ],
    "recommend-a-route": [
        ["What might change the faster choice?", "The walk from the subway to school.", "A shorter bus journey.", "The subway ride is shorter, but the station is far from school."],
        ["Which fact would help compare total journey times?", "The walking time from the station.", "The price of coffee.", "Add walking time to the ride before deciding."],
    ],
    "brief-the-visitor": [
        ["What should you check before recommending the bus?", "How the visitor can pay.", "Whether there is a bus stop nearby.", "The stop is nearby, but the visitor lacks a bus card."],
        ["Which backup still needs a detail?", "The bus, pending payment information.", "The station, guaranteed to be open.", "The station may close. Confirm bus payment as a fallback."],
    ],
    "handle-an-interruption": [
        ["Which venue is now practical?", "The library.", "The closed café.", "The library has space and the café is closed."],
        ["What should the update say?", "The venue changed because the café closed.", "The visit was canceled.", "The alternative venue lets the visit proceed."],
    ],
    "reflect-on-the-outcome": [
        ["Why did the group move?", "The café closed.", "The library closed.", "The café closed and the group met at the library."],
        ["What should you improve next time?", "Arrange a backup location.", "Remove the meeting time.", "The reflection calls for a fallback plan."],
    ],
    "respond-to-feedback": [
        ["What did the absent visitor ask for?", "An earlier text message.", "A later meeting.", "The two requests combine advance notice with a text."],
        ["Which detail should the next message include?", "The new location and why it changed.", "Only a thank-you.", "The visitor missed the change and asked why the location moved."],
    ],
};

export function compareSources(id: string, review: string): Task | undefined {
    const pair = decisions[id.slice("advanced-".length)];
    if (!pair) return;
    return {
        id: "compare", skill: "recognition", review,
        prompts: pair.map(([cue, answer, distractor, reason], index) => ({
            cue, passage: id + "-source", opening: id + "-first", model: id + "-second",
            choices: index ? [distractor, answer] : [answer, distractor], expected: answer,
            hint: "Compare the written source with the conversation.",
            feedback: reason, mistake: "Check both sources again. " + reason,
        })),
    };
}
