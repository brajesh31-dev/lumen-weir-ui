# Release phases

1. Author standalone component art, native semantics, and responsive one-component demos.
2. Verify contract, exact source browser interactions, offline package installation, and static Pages assembly.
3. Verify issue, pull request, and Dependabot queues, configure Pages source as GitHub Actions, then verify hosted exact revision.
4. Create a new immutable tag only after checks pass. Verify GitHub Release, GitHub Packages, and public npm independently; never replace an existing version.
5. Public npm remains separate and requires confirmed registry authorization. A GitHub Packages publication does not satisfy public npm.
