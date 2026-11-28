import { TestBed } from '@angular/core/testing';

import { RetoursDefilants } from './retours-defilants';

const RETOURS_TEST = [
  { texte: 'Un repas excellent, du début à la fin.', auteur: 'Claire', prestation: 'Mariage' },
  { texte: 'Équipe professionnelle et à l’écoute.' },
];

describe('RetoursDefilants', () => {
  it('n’affiche aucune section sans retour', () => {
    const fixture = TestBed.createComponent(RetoursDefilants);
    fixture.componentRef.setInput('retours', []);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('section')).toBeNull();
  });

  it('masque la copie du défilement aux lecteurs d’écran', () => {
    const fixture = TestBed.createComponent(RetoursDefilants);
    fixture.componentRef.setInput('retours', RETOURS_TEST);
    fixture.detectChanges();
    const listes: NodeListOf<HTMLUListElement> =
      fixture.nativeElement.querySelectorAll('.retours__liste');

    expect(listes.length).toBe(2);
    expect(listes[0].textContent).toContain('Un repas excellent');
    expect(listes[1].getAttribute('aria-hidden')).toBe('true');
  });

  it('met le défilement en pause puis le reprend', () => {
    const fixture = TestBed.createComponent(RetoursDefilants);
    fixture.componentRef.setInput('retours', RETOURS_TEST);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const bouton = element.querySelector<HTMLButtonElement>('.retours__pause')!;
    const zone = element.querySelector('.retours__zone')!;

    bouton.click();
    fixture.detectChanges();
    expect(zone.classList).toContain('retours__zone--pause');
    expect(bouton.getAttribute('aria-label')).toBe('Reprendre le défilement');

    bouton.click();
    fixture.detectChanges();
    expect(zone.classList).not.toContain('retours__zone--pause');
  });
});
