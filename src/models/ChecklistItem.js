/**
 * Value Object representing a single checklist entry.
 * Immutable identity (id) + mutable completion state.
 */
export class ChecklistItem {
  constructor({ id, title, note = '', isChecked = false, isCustom = false, createdAt = Date.now(), deletedAt = null }) {
    this.id = id
    this.title = title
    this.note = note
    this.isChecked = isChecked
    this.isCustom = isCustom
    this.createdAt = createdAt
    this.deletedAt = deletedAt
  }

  get isDeleted() {
    return this.deletedAt !== null
  }

  markDeleted() {
    this.deletedAt = Date.now()
  }

  restore() {
    this.deletedAt = null
  }

  toggle() {
    this.isChecked = !this.isChecked
    return this
  }

  clone() {
    return new ChecklistItem({ ...this })
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      note: this.note,
      isChecked: this.isChecked,
      isCustom: this.isCustom,
      createdAt: this.createdAt,
      deletedAt: this.deletedAt
    }
  }

  static fromJSON(json) {
    return new ChecklistItem(json)
  }
}
