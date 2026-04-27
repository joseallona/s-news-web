const VALID_BIASES = ['neutral', 'left', 'center', 'right'] as const
export type Bias = typeof VALID_BIASES[number]

function readBias(): Bias {
  const v = (process.env.NEXT_PUBLIC_BIAS || '').toLowerCase()
  return (VALID_BIASES as readonly string[]).includes(v) ? (v as Bias) : 'neutral'
}

export const config = {
  apiUrl:     process.env.NEXT_PUBLIC_API_URL!,
  apiKey:     process.env.NEXT_PUBLIC_API_KEY!,
  topicId:    process.env.NEXT_PUBLIC_TOPIC_ID
                ? Number(process.env.NEXT_PUBLIC_TOPIC_ID)
                : undefined,
  topicName:  process.env.NEXT_PUBLIC_TOPIC_NAME || undefined,
  bias:       readBias(),
  // Derived: is this frontend scoped to a single topic?
  get isSingleTopic() {
    return this.topicId != null || this.topicName != null
  },
}
