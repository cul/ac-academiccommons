class EditTokenIndex < ActiveRecord::Migration[8.0]
  def change
    remove_index :tokens, [:authorizable_type, :authorizable_id], unique: true
    add_index :tokens, [:authorizable_type, :authorizable_id, :scope], unique: true 
  end
end
