# Mandarin course objectives

[Curriculum](curriculum.md) · [Worked examples](lesson-examples.md) · [Verification](verification.md)

The 97 positions below follow the recommended teaching order. The level, position and objective come from the course map. Each lesson slug identifies a stable record. The models are example IDs. The checks are activity IDs in player order. A learner can choose a different starting point in Learn.

**Status** · All 97 positions are authored and linked. The content checker verifies the full catalogue. Each position reached its recap in local browser checks. The [verification record](verification.md#mandarin-course-audit-and-handoff) describes the checks. Mandarin editorial review is pending for every level.

Use the [lesson data](../shared/data/lessons.ts) for prompts and [examples](../shared/data/mandarin.ts) for the Chinese, pinyin and English. The [café player](../app/components/learning/CafeLesson.vue) preserves the seven original steps. A listening step marked **first** precedes the explanation. A final task can draw on the earlier models listed in the same level.

## Beginner · Foundations

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| F1 · Meet Mandarin (`meet-mandarin`) | Recognize a greeting and answer aloud. | `greeting` | `recognize-greeting`, `reply-aloud` | `linked-tones` |
| F2 · Read a syllable (`read-a-syllable`) | Match a spoken syllable to its pinyin. | `greeting`, `ni`, `hao` | `match-syllable` | — |
| F3 · Hear pitch (`hear-pitch`) | Distinguish the four tones and imitate a pitch shape. | `ni`, `high`, `rising`, `low`, `falling`, `neutral` | `choose-pitch`, `imitate` | — |
| F4 · Link tones (`link-tones`) | Hear the change between two third tones in a greeting. | `low`, `separate`, `linked` | `compare-tones` | `linked-tones` |
| F5 · First strokes (`first-strokes`) | Trace a character and reproduce it from a cue. | `greeting`, `one`, `person`, `mouth`, `sun` | `first-character` | — |
| F6 · Write and type a greeting (`write-and-type-a-greeting`) | Write a greeting from memory and type it with a Chinese keyboard. | `person`, `personPart`, `womanPart`, `ni`, `hao`, `greeting` | `handwrite-greeting`, `send-greeting` | — |

## Beginner · Unit 1 · First introductions

Meet a classmate and exchange names and origins.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 1.1 · Say hello (`say-hello`) | Greet a classmate and ask how a friend is doing. | `greeting`, `howAreYou`, `well`, `andYou`, `reply` | `choose-a-greeting`, `answer-a-friend`, `type-a-reply` | `questions-with-ma` |
| 1.2 · Exchange names (`exchange-names`) | Ask for a name and introduce yourself. | `greeting`, `exchange-names-first`, `exchange-names-second` | `understand`, `respond`, `message` | `exchange-names-pattern` |
| 1.3 · Ask about origins (`ask-about-origins`) | Ask where someone is from and answer with a place. | `exchange-names-response`, `ask-about-origins-first`, `ask-about-origins-second` | `understand`, `respond`, `message`, `handwrite` | `ask-about-origins-pattern` |

## Beginner · Unit 2 · Contact details

Stay in touch by exchanging phone numbers.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 2.1 · Count and say digits (`count-and-say-digits`) | Count to 99 and say a phone number digit by digit. | `chinese`, `count-and-say-digits-first`, `count-and-say-digits-second` | `understand`, `respond`, `message` | `count-and-say-digits-pattern` |
| 2.2 · Ask about age (`ask-about-age`) | Ask an adult or a child their age. | `count-and-say-digits-response`, `ask-about-age-first`, `ask-about-age-second` | `understand`, `respond`, `message` | `ask-about-age-pattern` |
| 2.3 · Exchange numbers (`exchange-numbers`) | Exchange numbers and confirm a changed digit. | `ask-about-age-response`, `exchange-numbers-first`, `exchange-numbers-second` | `understand`, `respond`, `message`, `handwrite` | `exchange-numbers-pattern` |

## Beginner · Unit 3 · Family and pets

Share a photo and ask about a favorite animal.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 3.1 · Introduce family (`introduce-family`) | Introduce a relative and a friend in a photo. | `age`, `introduce-family-first`, `introduce-family-second` | `understand`, `respond`, `message` | `introduce-family-pattern` |
| 3.2 · Describe pets (`describe-pets`) | Say which pets you have and how many. | `introduce-family-response`, `describe-pets-first`, `describe-pets-second` | `understand`, `respond`, `message` | `describe-pets-pattern` |
| 3.3 · Ask about likes (`ask-about-likes`) | Ask about a favorite animal and follow up. | `describe-pets-response`, `ask-about-likes-first`, `ask-about-likes-second` | `understand`, `respond`, `message`, `handwrite` | `ask-about-likes-pattern` |

## Beginner · Unit 4 · A time and place

Agree on a day, time and meeting place.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 4.1 · Choose a day (`choose-a-day`) | Choose a day and distinguish a date from a weekday. | `family`, `choose-a-day-first`, `choose-a-day-second` | `understand`, `respond`, `message` | `choose-a-day-pattern` |
| 4.2 · Suggest a time (`suggest-a-time`) | Suggest a time and recognize a half hour. | `choose-a-day-response`, `suggest-a-time-first`, `suggest-a-time-second` | `understand`, `respond`, `message` | `suggest-a-time-pattern` |
| 4.3 · Confirm the plan (`confirm-the-plan`) | Confirm a meeting time and place in writing. | `suggest-a-time-first`, `three`, `school`, `confirm-the-plan-second` | `hear-the-time`, `reply-to-change`, `write-the-time`, `send-the-plan`, `handwrite` | `time-before-action` |

## Beginner · Unit 5 · A café order

Order food and a drink and check the order.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 5.1 · Ordering a drink (`ordering-a-drink`) | Order a drink and answer a café question. | `ask`, `order`, `statement`, `question` | `drinks`, `recognize`, `cup`, `exchange`, `question`, `repeat`, `build` | `questions-with-ma` |
| 5.2 · Add food (`add-food`) | Add food and specify the number of servings. | `order`, `add-food-first`, `add-food-second` | `understand`, `respond`, `message` | `add-food-pattern` |
| 5.3 · Check an order (`check-an-order`) | Confirm a drink and correct a quantity. | `add-food-response`, `check-an-order-first`, `check-an-order-second` | `understand`, `respond`, `message`, `handwrite` | `check-an-order-pattern` |

## Beginner · Unit 6 · A gift

Choose a gift and check how much it costs.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 6.1 · Point to an item (`point-to-an-item`) | Point out a book or a cup using its counter. | `order`, `point-to-an-item-first`, `point-to-an-item-second` | `understand`, `respond`, `message` | `point-to-an-item-pattern` |
| 6.2 · Ask the price (`ask-the-price`) | Ask the price and match it to a label. | `point-to-an-item-response`, `ask-the-price-first`, `ask-the-price-second` | `understand`, `respond`, `message` | `ask-the-price-pattern` |
| 6.3 · Choose a quantity (`choose-a-quantity`) | Choose two gifts and check the total. | `ask-the-price-response`, `choose-a-quantity-first`, `choose-a-quantity-second` | `understand`, `respond`, `message`, `handwrite` | `choose-a-quantity-pattern` |

## Beginner · Unit 7 · The way to a friend

Find the station and choose how to travel.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 7.1 · Find a place (`find-a-place`) | Ask where the station is and recognize a nearby place. | `giftPrice`, `find-a-place-first`, `find-a-place-second` | `understand`, `respond`, `message` | `find-a-place-pattern` |
| 7.2 · Follow directions (`follow-directions`) | Follow a sequence of turns. | `find-a-place-response`, `follow-directions-first`, `follow-directions-second` | `understand`, `respond`, `message` | `follow-directions-pattern` |
| 7.3 · Choose transport (`choose-transport`) | Choose transport and explain how to get there. | `follow-directions-response`, `choose-transport-first`, `choose-transport-second` | `understand`, `respond`, `message`, `handwrite` | `choose-transport-pattern` |

## Beginner · Unit 8 · Plans for a visit

Plan a visit around classes and travel.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 8.1 · Describe a routine (`describe-a-routine`) | Describe a daily routine in order. | `location`, `describe-a-routine-first`, `describe-a-routine-second` | `understand`, `respond`, `message` | `describe-a-routine-pattern` |
| 8.2 · Say what you can do (`say-what-you-can-do`) | Explain what you know how to do and when you can come. | `describe-a-routine-response`, `say-what-you-can-do-first`, `say-what-you-can-do-second` | `understand`, `respond`, `message` | `say-what-you-can-do-pattern` |
| 8.3 · Agree on the visit (`agree-on-the-visit`) | Agree on a visit with a time, route and destination. | `say-what-you-can-do-response`, `agree-on-the-visit-first`, `agree-on-the-visit-second` | `understand`, `respond`, `message`, `handwrite` | `agree-on-the-visit-pattern` |

## Beginner · Final task

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| Final · Meet at the café (`beginner-final`) | Introduce yourself, order and confirm a meeting. | Earlier exchanges | `name`, `origin`, `preference`, `menu`, `order`, `directions`, `write-order`, `write-time`, `message` | — |

## Intermediate · Unit 1 · A shared interest

Introduce a partner and explain a shared interest.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 1.1 · Find common ground (`intermediate-find-common-ground`) | Find a common interest with a new classmate. | `exchange-names-response`, `intermediate-find-common-ground-first`, `intermediate-find-common-ground-second` · `classmate-source`, `classmate-source-retry` · Recall `exchange-names` | `understand`, `read-update`, `respond`, `message` | `intermediate-find-common-ground-pattern` |
| 1.2 · Ask about experience (`intermediate-ask-about-experience`) | Ask about a past trip and share an experience. | `intermediate-find-common-ground-message-0`, `intermediate-ask-about-experience-first`, `intermediate-ask-about-experience-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-ask-about-experience-pattern` |
| 1.3 · Explain a reason (`intermediate-explain-a-reason`) | Explain why you joined a language group. | `intermediate-ask-about-experience-message-0`, `intermediate-explain-a-reason-first`, `intermediate-explain-a-reason-second` | `understand`, `respond`, `message` | `intermediate-explain-a-reason-pattern` |
| 1.4 · Introduce a partner (`intermediate-introduce-a-partner`) | Ask permission and introduce a partner’s goal. | `intermediate-explain-a-reason-message-0`, `intermediate-introduce-a-partner-first`, `intermediate-introduce-a-partner-second` | `understand`, `respond`, `message` | `intermediate-introduce-a-partner-pattern` |

## Intermediate · Unit 2 · A corrected contact

Clarify a name or number and send the correction.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 2.1 · Check what you heard (`intermediate-check-what-you-heard`) | Ask someone to repeat a number more slowly. | `exchange-numbers-second`, `intermediate-check-what-you-heard-first`, `intermediate-check-what-you-heard-second` · `classmate-contact-source`, `classmate-contact-source-retry` · Recall `exchange-numbers` | `understand`, `read-update`, `respond`, `message` | `intermediate-check-what-you-heard-pattern` |
| 2.2 · Clarify a name (`intermediate-clarify-a-name`) | Check which character a name uses. | `intermediate-check-what-you-heard-message-0`, `intermediate-clarify-a-name-first`, `intermediate-clarify-a-name-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-clarify-a-name-pattern` |
| 2.3 · Confirm a correction (`intermediate-confirm-a-correction`) | Distinguish two details and correct a mistake. | `intermediate-clarify-a-name-message-0`, `intermediate-confirm-a-correction-first`, `intermediate-confirm-a-correction-second` | `understand`, `respond`, `message` | `intermediate-confirm-a-correction-pattern` |
| 2.4 · Send an update (`intermediate-send-an-update`) | Send corrected details and check that they arrived. | `intermediate-confirm-a-correction-message-0`, `intermediate-send-an-update-first`, `intermediate-send-an-update-second` | `understand`, `respond`, `message` | `intermediate-send-an-update-pattern` |

## Intermediate · Unit 3 · A changing family photo

Describe how a pet has changed over time.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 3.1 · Describe what is happening (`intermediate-describe-what-is-happening`) | Describe what a pet is doing in a photograph. | `family`, `intermediate-describe-what-is-happening-first`, `intermediate-describe-what-is-happening-second` · `photo-source`, `photo-source-retry` · Recall `describe-pets` | `understand`, `read-update`, `respond`, `message` | `intermediate-describe-what-is-happening-pattern` |
| 3.2 · Compare two photos (`intermediate-compare-two-photos`) | Compare two pets in different photographs. | `intermediate-describe-what-is-happening-message-0`, `intermediate-compare-two-photos-first`, `intermediate-compare-two-photos-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-compare-two-photos-pattern` |
| 3.3 · Describe a change (`intermediate-describe-a-change`) | Explain how a pet has grown or changed. | `intermediate-compare-two-photos-message-0`, `intermediate-describe-a-change-first`, `intermediate-describe-a-change-second` | `understand`, `respond`, `message` | `intermediate-describe-a-change-pattern` |
| 3.4 · Tell the story (`intermediate-tell-the-story`) | Tell the story of a move and who cared for the pet. | `intermediate-describe-a-change-message-0`, `intermediate-tell-the-story-first`, `intermediate-tell-the-story-second` | `understand`, `respond`, `message` | `intermediate-tell-the-story-pattern` |

## Intermediate · Unit 4 · A delayed class

Reschedule a meeting after class runs late.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 4.1 · Identify the conflict (`intermediate-identify-the-conflict`) | Identify a conflict in a class schedule. | `school`, `intermediate-identify-the-conflict-first`, `intermediate-identify-the-conflict-second` · `meetup-source`, `meetup-source-retry` · Recall `confirm-the-plan` | `understand`, `read-update`, `respond`, `message` | `intermediate-identify-the-conflict-pattern` |
| 4.2 · Explain a delay (`intermediate-explain-a-delay`) | Give a reason for arriving late. | `intermediate-identify-the-conflict-message-0`, `intermediate-explain-a-delay-first`, `intermediate-explain-a-delay-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-explain-a-delay-pattern` |
| 4.3 · Suggest a new time (`intermediate-suggest-a-new-time`) | Offer a choice of new meeting times. | `intermediate-explain-a-delay-message-0`, `intermediate-suggest-a-new-time-first`, `intermediate-suggest-a-new-time-second` | `understand`, `respond`, `message` | `intermediate-suggest-a-new-time-pattern` |
| 4.4 · Confirm the outcome (`intermediate-confirm-the-outcome`) | Confirm the revised plan in a message. | `intermediate-suggest-a-new-time-message-0`, `intermediate-confirm-the-outcome-first`, `intermediate-confirm-the-outcome-second` | `understand`, `respond`, `message` | `intermediate-confirm-the-outcome-pattern` |

## Intermediate · Unit 5 · A sold-out drink

Find a substitute when the tea sells out.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 5.1 · Understand what is available (`intermediate-understand-what-is-available`) | Check which drinks sold out and what remains. | `order`, `intermediate-understand-what-is-available-first`, `intermediate-understand-what-is-available-second` · `cafe-source`, `cafe-source-retry` · Recall `ordering-a-drink` | `understand`, `read-update`, `respond`, `message` | `intermediate-understand-what-is-available-pattern` |
| 5.2 · Ask about alternatives (`intermediate-ask-about-alternatives`) | Ask about a substitute for an unavailable drink. | `intermediate-understand-what-is-available-message-0`, `intermediate-ask-about-alternatives-first`, `intermediate-ask-about-alternatives-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-ask-about-alternatives-pattern` |
| 5.3 · Specify a preference (`intermediate-specify-a-preference`) | Request a drink with less sugar or no ice. | `intermediate-ask-about-alternatives-message-0`, `intermediate-specify-a-preference-first`, `intermediate-specify-a-preference-second` | `understand`, `respond`, `message` | `intermediate-specify-a-preference-pattern` |
| 5.4 · Check the new order (`intermediate-check-the-new-order`) | Check the revised order and its price. | `intermediate-specify-a-preference-message-0`, `intermediate-check-the-new-order-first`, `intermediate-check-the-new-order-second` | `understand`, `respond`, `message` | `intermediate-check-the-new-order-pattern` |

## Intermediate · Unit 6 · A gift exchange

Exchange a gift and settle the price difference.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 6.1 · Explain the problem (`intermediate-explain-the-problem`) | Tell the seller why a gift does not fit. | `ask-the-price-first`, `intermediate-explain-the-problem-first`, `intermediate-explain-the-problem-second` · `gift-source`, `gift-source-retry` · Recall `ask-the-price` | `understand`, `read-update`, `respond`, `message` | `intermediate-explain-the-problem-pattern` |
| 6.2 · Compare choices (`intermediate-compare-choices`) | Compare two replacements by color and cost. | `intermediate-explain-the-problem-message-0`, `intermediate-compare-choices-first`, `intermediate-compare-choices-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-compare-choices-pattern` |
| 6.3 · Request an exchange (`intermediate-request-an-exchange`) | Ask to exchange a gift and show the receipt. | `intermediate-compare-choices-message-0`, `intermediate-request-an-exchange-first`, `intermediate-request-an-exchange-second` | `understand`, `respond`, `message` | `intermediate-request-an-exchange-pattern` |
| 6.4 · Confirm the terms (`intermediate-confirm-the-terms`) | Read the exchange terms and confirm the difference. | `intermediate-request-an-exchange-message-0`, `intermediate-confirm-the-terms-first`, `intermediate-confirm-the-terms-second` | `understand`, `respond`, `message` | `intermediate-confirm-the-terms-pattern` |

## Intermediate · Unit 7 · A detour

Find a new route and report the delay.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 7.1 · Interpret a notice (`intermediate-interpret-a-notice`) | Identify a service change and its cause in a notice. | `choose-transport-response`, `intermediate-interpret-a-notice-first`, `intermediate-interpret-a-notice-second` · `directions-route-source`, `directions-route-source-retry` · Recall `choose-transport` | `understand`, `read-update`, `respond`, `message` | `intermediate-interpret-a-notice-pattern` |
| 7.2 · Ask for directions (`intermediate-ask-for-directions`) | Ask how to reach a landmark on foot. | `intermediate-interpret-a-notice-message-0`, `intermediate-ask-for-directions-first`, `intermediate-ask-for-directions-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-ask-for-directions-pattern` |
| 7.3 · Explain a transfer (`intermediate-explain-a-transfer`) | Explain a transfer and choose an exit. | `intermediate-ask-for-directions-message-0`, `intermediate-explain-a-transfer-first`, `intermediate-explain-a-transfer-second` | `understand`, `respond`, `message` | `intermediate-explain-a-transfer-pattern` |
| 7.4 · Estimate arrival (`intermediate-estimate-arrival`) | Estimate arrival after a detour. | `intermediate-explain-a-transfer-message-0`, `intermediate-estimate-arrival-first`, `intermediate-estimate-arrival-second` | `understand`, `respond`, `message` | `intermediate-estimate-arrival-pattern` |

## Intermediate · Unit 8 · A revised visit

Agree on a visit and report what changed.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 8.1 · Describe a routine (`intermediate-describe-a-routine`) | Describe what you do each week. | `agree-on-the-visit-second`, `intermediate-describe-a-routine-first`, `intermediate-describe-a-routine-second` · `visit-source`, `visit-source-retry` · Recall `agree-on-the-visit` | `understand`, `read-update`, `respond`, `message` | `intermediate-describe-a-routine-pattern` |
| 8.2 · Talk about ability (`intermediate-talk-about-ability`) | Compare a learned skill with how well you do it. | `intermediate-describe-a-routine-message-0`, `intermediate-talk-about-ability-first`, `intermediate-talk-about-ability-second` | `understand`, `respond`, `message`, `write-note` | `intermediate-talk-about-ability-pattern` |
| 8.3 · Negotiate a plan (`intermediate-negotiate-a-plan`) | Balance two preferences and agree on a plan. | `intermediate-talk-about-ability-message-0`, `intermediate-negotiate-a-plan-first`, `intermediate-negotiate-a-plan-second` | `understand`, `respond`, `message` | `intermediate-negotiate-a-plan-pattern` |
| 8.4 · Report what happened (`intermediate-report-what-happened`) | Report the original plan and what happened instead. | `intermediate-negotiate-a-plan-message-0`, `intermediate-report-what-happened-first`, `intermediate-report-what-happened-second` | `understand`, `respond`, `message` | `intermediate-report-what-happened-pattern` |

## Intermediate · Final task

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| Final · Change the visit (`intermediate-final`) | Clarify a change and explain the revised plan. | `newTime`, `timeAgain` | `route`, `clarify`, `meeting-point`, `substitute`, `note`, `update`, `retell`, `follow-up` | — |

## Advanced · Unit 1 · A guest interview

Interview a guest and introduce them to a group.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 1.1 · Interview a guest (`advanced-interview-a-guest`) | Ask a guest about their experience politely. | `exchange-names-response`, `advanced-interview-a-guest-first`, `advanced-interview-a-guest-second`, `advanced-interview-a-guest-source` · Earlier messages and reports · `classmate-evidence`, `classmate-conversation`, `classmate-conversation-retry` · Recall `exchange-names` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-interview-a-guest-pattern` |
| 1.2 · Follow up on a story (`advanced-follow-up-on-a-story`) | Follow up on a detail in a story. | `advanced-interview-a-guest-response`, `advanced-follow-up-on-a-story-first`, `advanced-follow-up-on-a-story-second`, `advanced-follow-up-on-a-story-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-follow-up-on-a-story-pattern` |
| 1.3 · Report a viewpoint (`advanced-report-a-viewpoint`) | Distinguish a reported opinion from a verified fact. | `advanced-follow-up-on-a-story-response`, `advanced-report-a-viewpoint-first`, `advanced-report-a-viewpoint-second`, `advanced-report-a-viewpoint-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-report-a-viewpoint-pattern` |
| 1.4 · Introduce the guest (`advanced-introduce-the-guest`) | Adapt a spoken introduction for an event page. | `advanced-report-a-viewpoint-response`, `advanced-introduce-the-guest-first`, `advanced-introduce-the-guest-second`, `advanced-introduce-the-guest-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-introduce-the-guest-pattern` |

## Advanced · Unit 2 · A conflicting announcement

Reconcile two notices and share the correction.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 2.1 · Reconcile two versions (`advanced-reconcile-two-versions`) | Identify conflicting contact details in two notices. | `exchange-numbers-second`, `advanced-reconcile-two-versions-first`, `advanced-reconcile-two-versions-second`, `advanced-reconcile-two-versions-source` · Earlier messages and reports · `classmate-contact-evidence`, `classmate-contact-conversation`, `classmate-contact-conversation-retry` · Recall `exchange-numbers` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-reconcile-two-versions-pattern` |
| 2.2 · Ask for clarification (`advanced-ask-for-clarification`) | Ask an organizer to verify a specific detail. | `advanced-reconcile-two-versions-response`, `advanced-ask-for-clarification-first`, `advanced-ask-for-clarification-second`, `advanced-ask-for-clarification-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-ask-for-clarification-pattern` |
| 2.3 · Correct a misunderstanding (`advanced-correct-a-misunderstanding`) | Record the correction and identify the official version. | `advanced-ask-for-clarification-response`, `advanced-correct-a-misunderstanding-first`, `advanced-correct-a-misunderstanding-second`, `advanced-correct-a-misunderstanding-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-correct-a-misunderstanding-pattern` |
| 2.4 · Adjust the tone (`advanced-adjust-the-tone`) | Rewrite a formal notice for a group chat. | `advanced-correct-a-misunderstanding-response`, `advanced-adjust-the-tone-first`, `advanced-adjust-the-tone-second`, `advanced-adjust-the-tone-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-adjust-the-tone-pattern` |

## Advanced · Unit 3 · Pet adoption

Weigh the responsibilities of adopting a pet.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 3.1 · Identify priorities (`advanced-identify-priorities`) | Identify the responsibilities of adopting a pet. | `family`, `advanced-identify-priorities-first`, `advanced-identify-priorities-second`, `advanced-identify-priorities-source` · Earlier messages and reports · `photo-evidence`, `photo-conversation`, `photo-conversation-retry` · Recall `describe-pets` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-identify-priorities-pattern` |
| 3.2 · Compare viewpoints (`advanced-compare-viewpoints`) | Compare two accounts of pet ownership. | `advanced-identify-priorities-response`, `advanced-compare-viewpoints-first`, `advanced-compare-viewpoints-second`, `advanced-compare-viewpoints-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-compare-viewpoints-pattern` |
| 3.3 · Discuss consequences (`advanced-discuss-consequences`) | Explain why a proposed solution might fail. | `advanced-compare-viewpoints-response`, `advanced-discuss-consequences-first`, `advanced-discuss-consequences-second`, `advanced-discuss-consequences-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-discuss-consequences-pattern` |
| 3.4 · Make a recommendation (`advanced-make-a-recommendation`) | Recommend an option and respond to a concern. | `advanced-discuss-consequences-response`, `advanced-make-a-recommendation-first`, `advanced-make-a-recommendation-second`, `advanced-make-a-recommendation-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-make-a-recommendation-pattern` |

## Advanced · Unit 4 · A group schedule

Negotiate a meeting time that works for the group.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 4.1 · Read conditions (`advanced-read-conditions`) | Identify a deadline and conditions for rescheduling. | `school`, `advanced-read-conditions-first`, `advanced-read-conditions-second`, `advanced-read-conditions-source` · Earlier messages and reports · `meetup-evidence`, `meetup-conversation`, `meetup-conversation-retry` · Recall `confirm-the-plan` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-read-conditions-pattern` |
| 4.2 · Compare schedules (`advanced-compare-schedules`) | Compare schedules against a venue restriction. | `advanced-read-conditions-response`, `advanced-compare-schedules-first`, `advanced-compare-schedules-second`, `advanced-compare-schedules-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-compare-schedules-pattern` |
| 4.3 · Negotiate a change (`advanced-negotiate-a-change`) | Propose a compromise and acknowledge a concern. | `advanced-compare-schedules-response`, `advanced-negotiate-a-change-first`, `advanced-negotiate-a-change-second`, `advanced-negotiate-a-change-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-negotiate-a-change-pattern` |
| 4.4 · Confirm responsibilities (`advanced-confirm-responsibilities`) | Confirm the decision and assign follow-up work. | `advanced-negotiate-a-change-response`, `advanced-confirm-responsibilities-first`, `advanced-confirm-responsibilities-second`, `advanced-confirm-responsibilities-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-confirm-responsibilities-pattern` |

## Advanced · Unit 5 · A group order

Meet a budget and deadline for a group order.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 5.1 · Gather requirements (`advanced-gather-requirements`) | Find the group’s priorities, budget and deadline. | `order`, `advanced-gather-requirements-first`, `advanced-gather-requirements-second`, `advanced-gather-requirements-source` · Earlier messages and reports · `cafe-evidence`, `cafe-conversation`, `cafe-conversation-retry` · Recall `ordering-a-drink` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-gather-requirements-pattern` |
| 5.2 · Clarify a substitution (`advanced-clarify-a-substitution`) | Ask about the price and timing of a substitute. | `advanced-gather-requirements-response`, `advanced-clarify-a-substitution-first`, `advanced-clarify-a-substitution-second`, `advanced-clarify-a-substitution-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-clarify-a-substitution-pattern` |
| 5.3 · Weigh tradeoffs (`advanced-weigh-tradeoffs`) | Justify a choice between two orders. | `advanced-clarify-a-substitution-response`, `advanced-weigh-tradeoffs-first`, `advanced-weigh-tradeoffs-second`, `advanced-weigh-tradeoffs-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-weigh-tradeoffs-pattern` |
| 5.4 · Resolve a disagreement (`advanced-resolve-a-disagreement`) | Resolve a disagreement and confirm the revised order. | `advanced-weigh-tradeoffs-response`, `advanced-resolve-a-disagreement-first`, `advanced-resolve-a-disagreement-second`, `advanced-resolve-a-disagreement-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-resolve-a-disagreement-pattern` |

## Advanced · Unit 6 · A delivery error

Use a policy and an order record to resolve a delivery error.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 6.1 · Describe the problem (`advanced-describe-the-problem`) | Compare a delivered item with the original order. | `ask-the-price-first`, `advanced-describe-the-problem-first`, `advanced-describe-the-problem-second`, `advanced-describe-the-problem-source` · Earlier messages and reports · `gift-evidence`, `gift-conversation`, `gift-conversation-retry` · Recall `ask-the-price` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-describe-the-problem-pattern` |
| 6.2 · Interpret the terms (`advanced-interpret-the-terms`) | Identify a return deadline, exception and shipping cost. | `advanced-describe-the-problem-response`, `advanced-interpret-the-terms-first`, `advanced-interpret-the-terms-second`, `advanced-interpret-the-terms-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-interpret-the-terms-pattern` |
| 6.3 · Ask for a remedy (`advanced-ask-for-a-remedy`) | Request a remedy using evidence from the order. | `advanced-interpret-the-terms-response`, `advanced-ask-for-a-remedy-first`, `advanced-ask-for-a-remedy-second`, `advanced-ask-for-a-remedy-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-ask-for-a-remedy-pattern` |
| 6.4 · Respond to a counteroffer (`advanced-respond-to-a-counteroffer`) | Address a counteroffer and negotiate a solution. | `advanced-ask-for-a-remedy-response`, `advanced-respond-to-a-counteroffer-first`, `advanced-respond-to-a-counteroffer-second`, `advanced-respond-to-a-counteroffer-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-respond-to-a-counteroffer-pattern` |

## Advanced · Unit 7 · A disrupted route

Interpret a disruption and recommend a route.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 7.1 · Interpret an announcement (`advanced-interpret-an-announcement`) | Identify a disruption and the expected restart. | `choose-transport-response`, `advanced-interpret-an-announcement-first`, `advanced-interpret-an-announcement-second`, `advanced-interpret-an-announcement-source` · Earlier messages and reports · `directions-route-evidence`, `directions-route-conversation`, `directions-route-conversation-retry` · Recall `choose-transport` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-interpret-an-announcement-pattern` |
| 7.2 · Assess the information (`advanced-assess-the-information`) | Separate estimates from confirmed information. | `advanced-interpret-an-announcement-response`, `advanced-assess-the-information-first`, `advanced-assess-the-information-second`, `advanced-assess-the-information-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-assess-the-information-pattern` |
| 7.3 · Recommend a route (`advanced-recommend-a-route`) | Recommend a route using travel time and detours. | `advanced-assess-the-information-response`, `advanced-recommend-a-route-first`, `advanced-recommend-a-route-second`, `advanced-recommend-a-route-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-recommend-a-route-pattern` |
| 7.4 · Brief the visitor (`advanced-brief-the-visitor`) | Give a visitor a backup plan. | `advanced-recommend-a-route-response`, `advanced-brief-the-visitor-first`, `advanced-brief-the-visitor-second`, `advanced-brief-the-visitor-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-brief-the-visitor-pattern` |

## Advanced · Unit 8 · Hosting a visit

Host visitors, adapt to a change and report back.

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| 8.1 · Build a plan (`advanced-build-a-plan`) | Prioritize activities and accommodate the visitors. | `agree-on-the-visit-second`, `advanced-build-a-plan-first`, `advanced-build-a-plan-second`, `advanced-build-a-plan-source` · Earlier messages and reports · `visit-evidence`, `visit-conversation`, `visit-conversation-retry` · Recall `agree-on-the-visit` | `understand` **first**, `compare`, `respond`, `message`, `follow-up` | `advanced-build-a-plan-pattern` |
| 8.2 · Handle an interruption (`advanced-handle-an-interruption`) | Revise the plan after a last-minute interruption. | `advanced-build-a-plan-response`, `advanced-handle-an-interruption-first`, `advanced-handle-an-interruption-second`, `advanced-handle-an-interruption-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-handle-an-interruption-pattern` |
| 8.3 · Reflect on the outcome (`advanced-reflect-on-the-outcome`) | Explain the outcome and suggest an improvement. | `advanced-handle-an-interruption-response`, `advanced-reflect-on-the-outcome-first`, `advanced-reflect-on-the-outcome-second`, `advanced-reflect-on-the-outcome-source` | `understand` **first**, `compare`, `respond`, `message` | `advanced-reflect-on-the-outcome-pattern` |
| 8.4 · Respond to feedback (`advanced-respond-to-feedback`) | Respond to feedback and revise for an absent reader. | `advanced-reflect-on-the-outcome-response`, `advanced-respond-to-feedback-first`, `advanced-respond-to-feedback-second`, `advanced-respond-to-feedback-source` | `understand` **first**, `compare`, `respond`, `message`, `revise` | `advanced-respond-to-feedback-pattern` |

## Advanced · Final task

| Position and lesson | Objective | Teaching examples | Activity checks | Rule |
| --- | --- | --- | --- | --- |
| Final · Coordinate a group visit (`advanced-final`) | Resolve conflicting information and write for two audiences. | `announcement`, `venue`, `quote`, `announcementAgain`, `venueAgain`, `quoteAgain` · `compare`, `compareAgain` | `transport` **first**, `confirm-time`, `ask`, `compare`, `negotiate`, `group`, `formal`, `report` | — |
