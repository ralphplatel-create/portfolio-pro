function LanguageSwitcher({ language, changeLanguage }) {
  return (
    <select
      value={language}
      onChange={(e) => changeLanguage(e.target.value)}
    >
      <option value="fr">Français</option>
      <option value="en">English</option>
    </select>
  );
}

export default LanguageSwitcher;