interface FooterProps {
  isDarkTheme?: boolean;
}

export function Footer({ isDarkTheme = false }: FooterProps) {
  return (
    <footer
      className={`border-t py-14 text-[#F8F5EF] transition-colors duration-500 ${
        isDarkTheme
          ? 'border-[#B69A70]/25 bg-[#171310]'
          : 'border-[#D5C4AE]/60 bg-[#29231F]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:px-10 sm:text-left lg:px-14">
        <div>
          <p className="font-serif text-lg tracking-[0.22em] uppercase text-[#FFFDF9]">
            Bhuvi Porwal
          </p>
          <p className="mt-1.5 font-serif text-base italic text-[#D5C4AE]">
            Designed with creativity. Driven by experiences.
          </p>
        </div>

        <p className="text-xs tracking-[0.16em] uppercase text-[#D5C4AE]/75">
          &copy; 2026 Bhuvi Porwal. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
