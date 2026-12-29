# Maine Dispensary Guide tracking review

December 29, 2026 · Local proposal based on production aed11c3

## Stage 1 can ship independently

The eight resource forms open an email draft only. Seven use the existing leads address and market stats uses the existing press address. The address stays visible if no email app opens. A visitor must send the message. No submission, storage, automated response or delivery is confirmed. The existing five direct PDF links, updated launch checklist and report archive remain available.

The shared handler keeps the server success validator for a future separately approved endpoint. The current wrapper supplies no endpoint. The seven previously tagged draft buttons no longer feed the global action selector. Keep lead_form_start and lead_mailto_open as diagnostics. Exclude email drafts, success URLs, form_start, form_submit and lead_form_submission_attempt from confirmed lead counts. The other three mounted forms still use Formspree.

## Proposed GA4 change requires a separate decision

The existing rule creates mdg_qualified_action from mdg_action_select whenever action_id does not begin with cta-inline-SiteHeader-. It can count internal navigation, Formspree button presses and partner referrals. The proposed code adds action_kind to the raw selection and carries action_id onto the partner event. It leaves GA4 Admin untouched.

| Interaction | Proposed reporting | Included in qualified actions |
| --- | --- | --- |
| Validated server receipt | Count persisted requests once by request ID in the backend. Use lead_capture for consented analytics. | No |
| Dispensary referral | Count mdg_partner_referral once. The raw selection is diagnostic. | No |
| Directory and OCP map search | Filter mdg_action_select by map_search. | No |
| Expo, Happening, Katahdin and High 95 links | Filter by organizer. These four links are informational. | No |
| Archive to current calendar | Filter by internal_route. | No |
| Formspree button, email, phone and unclassified links | Keep as diagnostic selections. | No |
| Verified external directions or direct ticket link | Explicit directions or ticket marker after destination review. A click cannot confirm a visit or purchase. | Yes |

**Expected impact.** The reviewed directory and calendars currently contain no confirmed direction or direct ticket links. A zero qualified count is expected until an eligible destination is explicitly marked. This is a narrower KPI. Keep map searches and partner referrals visible separately. Do not sum raw selections, enhanced-measurement clicks and derived events.

## Proposed rollout after approval

1. Record the existing GA4 rule and key-event settings. Leave mdg_action_select unmarked. Register action_kind as an event-scoped custom dimension for reporting. Keep action_id available in export for matching.
2. Before deploying the classification branch, restrict mdg_qualified_action to event_name equal to mdg_action_select, destination_family equal to external_url, action_kind matching the case-sensitive expression ^(directions|ticket)$, and retain the header exclusion. Keep source parameters. If the rule cannot be narrowed, hold the branch. Old clients omit action_kind and should fail the positive filter.
3. Deploy the separate classification change only after verifying the rule. Document the cutover time and the temporary measurement gap. Leave lead_capture and mdg_partner_referral as separate outcomes.
4. Review consented organic activity. Check one referral per selection using session, page, action ID and timestamp in restored exports. Flag ambiguous matches. Confirm map searches, organizer links, forms and internal navigation generate no qualified actions. Do not infer that absent analytics means zero requests.
5. If classification fails, revert the classification code separately and leave the narrow filter in place pending review. Restoring the old rule would restore overlap. Keep the email-only containment independent.

## Local verification

Run npm run build, npm run typecheck and node --test src/components/LeadIntakeForm*.test.cjs scripts/check/resource-forms.test.mjs scripts/check/selection-kind.test.mjs on the combined review branch. The form tests use a mocked browser and fetch implementation. No live interactions are required. An unrelated existing market-stats test expects a live 60-second video caption while production describes a historical video.
