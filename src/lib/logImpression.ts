export interface ImpressionEvent {
  sponsor_id: string;
  placement: string;
  timestamp: string;
  page: string;
}

export function logImpression(
  event: ImpressionEvent
) {
  console.log(event);
}