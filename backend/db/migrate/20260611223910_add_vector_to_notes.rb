class AddVectorToNotes < ActiveRecord::Migration[8.1]
  def change
    add_column :notes, :embedding, :vector, limit: 768
  end
end
