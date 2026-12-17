import fs from 'fs'
import { parse } from 'acorn'

// The package imports all three grammars, even for users who only need FunC.
// Parse the published files rather than relying on the current Node runtime.
describe('Browser-compatible grammar syntax', () => {
  for (const name of ['func', 'fift', 'tlb']) {
    for (const [file, sourceType] of [
      [`src/languages/${name}.js`, 'module'],
      [`dist/${name}.es.min.js`, 'module'],
      [`dist/${name}.min.js`, 'script'],
    ]) {
      it(`parses ${file} without ES2018 regex features`, () => {
        parse(fs.readFileSync(file, 'utf8'), { ecmaVersion: 2017, sourceType })
      })
    }
  }
})
