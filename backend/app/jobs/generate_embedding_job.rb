class GenerateEmbeddingJob < ApplicationJob
  queue_as :default

  def perform(note_id)
    # @type {Note}
    note = Note.find_by(id: note_id)
    return unless note

    embedding = OllamaEmbeddings.embed(
      "#{note.title}\n\n#{note.content}"
    )

    note.update_column(:embedding, embedding)
  end
end
