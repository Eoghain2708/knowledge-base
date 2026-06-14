require "faraday"
require "json"
class OllamaEmbeddings
  def self.embed(text)
    response = Faraday.post(
      "http://localhost:11434/api/embeddings",
      {
        model: "nomic-embed-text",
        prompt: text
    }.to_json,
      "Content-Type" => "application/json"
    )

    JSON.parse(response.body)["embedding"]
  end
end
