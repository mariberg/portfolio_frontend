import './Writing.css'

interface WritingPost {
  tag: string
  tagVariant?: 'green' | 'perspective'
  title: string
  description: string
  url: string
  spotlightUrl?: string
  spotlightLabel?: string
  builderUrl?: string
  builderLabel?: string
}

const posts: WritingPost[] = [
  {
    tag: 'Technical · AI · AWS',
    tagVariant: 'green',
    title: 'The Agent is Just Another Client: Safe Database Writes with Strands Agents on AWS',
    description:
      'How a chat agent can safely write to DynamoDB through the same validated service functions as a REST API.',
    url: 'https://blog.marikabergman.com/the-agent-is-just-another-client-safe-database-writes-with-strands-agents-on-aws',
    spotlightUrl: 'https://builder.aws.com/content/3Mc0aUdLmACiQSYCYfRCBaxkm4Y/aws-community-builders-speed-run-2-winners',
    spotlightLabel: '🏆  AWS Community Builders Speed Run 2 · Tier 3 Winner ↗',
    builderLabel: 'Read on AWS Builder Center ↗',
    builderUrl: 'https://builder.aws.com/content/3MQv0FiPAYLc2ubiFwlnQ2xmTqT/the-agent-is-just-another-client-safe-database-writes-with-strands-agents-on-aws',
  },
  {
    tag: 'Technical · AI · AWS',
    tagVariant: 'green',
    title: 'Personalising LLM Vocabulary with DynamoDB and Deterministic Filters',
    description:
      "Why prompting alone wasn't enough — and how a hybrid LLM and deterministic filtering approach produced more reliable personalisation.",
    url: 'https://blog.marikabergman.com/personalising-llm-output-with-dynamodb-and-deterministic-filters',
  },
  {
    tag: 'Perspective · Systems Thinking',
    tagVariant: 'perspective',
    title: 'I Learned Systems Thinking Without Knowing It',
    description:
      'How a decade working with ERP systems in operations gave me the mental models for cloud architecture — before I knew what to call them.',
    url: 'https://blog.marikabergman.com/i-learned-systems-thinking-without-knowing-it',
    spotlightUrl: 'https://builder.aws.com/content/3GE8n5vnOllNTlpq27Dg5OwYV73/aws-community-builders-spotlight-june-29th-edition',
    spotlightLabel: '🏆  Featured in AWS Community Builders Spotlight ↗',
  },
]

function Writing() {
  return (
    <section className="writing" id="writing">
      <p className="writing-label">// writing</p>
      <h2 className="writing-heading">Selected Posts</h2>
      <p className="writing-intro">
        I write about what I build — serverless architecture, AI integration, and the
        occasional reflection on how systems thinking transfers across domains.
      </p>
      <div className="writing-list">
        {posts.map((post) => (
          <a
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="writing-card"
          >
            <div className="writing-card-body">
              <div className={`writing-card-tag${post.tagVariant === 'perspective' ? ' tag-perspective' : ''}`}>
                {post.tag}
              </div>
              <div className="writing-card-title">{post.title}</div>
              {(post.spotlightUrl || post.builderUrl) && (
                <div className="writing-card-links">
                  {post.spotlightUrl && (
                    <a
                      href={post.spotlightUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="writing-card-spotlight"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {post.spotlightLabel}
                    </a>
                  )}
                  {post.builderUrl && (
                    <a
                      href={post.builderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="writing-card-builder"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {post.builderLabel}
                    </a>
                  )}
                </div>
              )}
              <p className="writing-card-desc">{post.description}</p>
            </div>
            <span className="writing-card-arrow">↗</span>
          </a>
        ))}
      </div>
      <a
        href="https://blog.marikabergman.com"
        target="_blank"
        rel="noopener noreferrer"
        className="writing-blog-link"
      >
        Read more on my blog →
      </a>
    </section>
  )
}

export default Writing
