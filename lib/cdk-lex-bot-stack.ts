import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lex from 'aws-cdk-lib/aws-lex';

export class CdkLexBotStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const bot = new lex.CfnBot(this, 'SampleBot', {
      name: 'SampleLexBot',
      dataPrivacy: {
        childDirected: false,
      },
      idleSessionTtlInSeconds: 300,
      roleArn: 'arn:aws:iam::123456789012:role/lex-bot-role',
      botTags: [
        {
          key: 'Name',
          value: 'SampleLexBot',
        },
      ],
      botLocales: [
        {
          localeId: 'en_US',
          nluConfidenceThreshold: 0.4,
        },
      ],
    });
  }
}
