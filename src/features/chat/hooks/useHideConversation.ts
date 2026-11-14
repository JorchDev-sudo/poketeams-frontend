// hooks/useHideConversation.ts
import { useMutation } from '@apollo/client/react'
import { chatClient } from '../lib/chatClient'
import { HIDE_CONVERSATION } from '../graphql/chat'

export function useHideConversation() {
    const [mutate] = useMutation(HIDE_CONVERSATION, { client: chatClient })
    return async (conversationId: string) => {
        await mutate({
            variables: { conversationId },
            update: cache => {
                cache.evict({ id: cache.identify({ __typename: 'Conversation', id: conversationId }) })
                cache.gc()
            },
        })
    }
}