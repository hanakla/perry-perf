#!/bin/bash
# usage: status.sh <state> <description>: shows the run on the pull request of this repository.
gh api "repos/$GITHUB_REPOSITORY/statuses/$SHA" -f state="$1" -f context=check -f description="$2" -f target_url="https://github.com/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID" --silent
